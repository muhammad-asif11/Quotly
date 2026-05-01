import auth from '@react-native-firebase/auth';

export const registerUser = async (email, password) => {
  console.log('hello node')
  try {
    const userCredential =
      await auth().createUserWithEmailAndPassword(email, password);

    // await userCredential.user.sendEmailVerification();
    return userCredential.user;
  } catch (error) {
    let msg = 'Unknown error';
    switch (error.code) {
      case 'auth/email-already-in-use':
        msg = 'Email already in use';
        break;
      case 'auth/invalid-email':
        msg = 'Invalid email address';
        break;
      case 'auth/weak-password':
        msg = 'Password must be at least 6 characters';
        break;
    }
    throw new Error(msg);
  }
};
