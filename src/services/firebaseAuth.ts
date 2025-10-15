import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  updateProfile,
  onAuthStateChanged
} from 'firebase/auth';
import type { User } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

export interface UserProfile {
  uid: string;
  email: string;
  fullname: string;
  username: string;
  employee_id?: string;
  department?: string;
  position?: string;
  role: 'student' | 'instructor' | 'admin';
  profile_image_url?: string;
  phone_number?: string;
  office_location?: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
  last_login?: Date;
}

export interface SignupData {
  fullname: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface LoginData {
  username: string;
  password: string;
  rememberMe: boolean;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: UserProfile;
    token: string;
  } | null;
}

class FirebaseAuthService {
  // Sign up new user
  async signup(userData: SignupData): Promise<AuthResponse> {
    try {
      // Validate passwords match
      if (userData.password !== userData.confirmPassword) {
        return {
          success: false,
          message: 'Passwords do not match',
          data: null
        };
      }

      // Create user with Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        userData.email, 
        userData.password
      );

      const user = userCredential.user;

      // Create username from email (before @)
      const username = userData.email.split('@')[0];

      // Update Firebase Auth profile
      await updateProfile(user, {
        displayName: userData.fullname
      });

      // Get Firebase ID token
      const token = await user.getIdToken();

      // Create user profile in Firestore
      const userProfile: UserProfile = {
        uid: user.uid,
        email: user.email!,
        fullname: userData.fullname,
        username: username,
        role: 'student',
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      };

      // Save to Firestore
      await setDoc(doc(db, 'users', user.uid), userProfile);

      return {
        success: true,
        message: 'User created successfully',
        data: {
          user: userProfile,
          token: token
        }
      };

    } catch (error: any) {
      let message = 'An error occurred during signup';
      
      if (error.code === 'auth/email-already-in-use') {
        message = 'Email is already registered';
      } else if (error.code === 'auth/weak-password') {
        message = 'Password is too weak';
      } else if (error.code === 'auth/invalid-email') {
        message = 'Invalid email address';
      }

      return {
        success: false,
        message: message,
        data: null
      };
    }
  }

  // Sign in user
  async login(loginData: LoginData): Promise<AuthResponse> {
    try {
      // Try login with username as email first
      let userCredential;
      
      try {
        userCredential = await signInWithEmailAndPassword(
          auth, 
          loginData.username, 
          loginData.password
        );
      } catch (error) {
        // If username is not an email, try to find user by username
        // For now, we'll assume username is email
        throw error;
      }

      const user = userCredential.user;
      
      // Get Firebase ID token
      const token = await user.getIdToken();

      // Get user profile from Firestore
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      
      if (!userDoc.exists()) {
        return {
          success: false,
          message: 'User profile not found',
          data: null
        };
      }

      const userProfile = userDoc.data() as UserProfile;

      // Check if user is active
      if (!userProfile.is_active) {
        return {
          success: false,
          message: 'Account is deactivated',
          data: null
        };
      }

      // Update last login
      await setDoc(doc(db, 'users', user.uid), {
        ...userProfile,
        last_login: new Date(),
        updated_at: new Date()
      }, { merge: true });

      return {
        success: true,
        message: 'Login successful',
        data: {
          user: userProfile,
          token: token
        }
      };

    } catch (error: any) {
      let message = 'Invalid credentials';
      
      if (error.code === 'auth/user-not-found') {
        message = 'User not found';
      } else if (error.code === 'auth/wrong-password') {
        message = 'Wrong password';
      } else if (error.code === 'auth/invalid-email') {
        message = 'Invalid email format';
      } else if (error.code === 'auth/user-disabled') {
        message = 'Account has been disabled';
      }

      return {
        success: false,
        message: message,
        data: null
      };
    }
  }

  // Sign out user
  async logout(): Promise<void> {
    await signOut(auth);
  }

  // Get current user
  getCurrentUser(): User | null {
    return auth.currentUser;
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!auth.currentUser;
  }

  // Listen to auth state changes
  onAuthStateChanged(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, callback);
  }

  // Get user profile from Firestore
  async getUserProfile(uid: string): Promise<UserProfile | null> {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        return userDoc.data() as UserProfile;
      }
      return null;
    } catch (error) {
      console.error('Error getting user profile:', error);
      return null;
    }
  }
}

export const firebaseAuthService = new FirebaseAuthService();
