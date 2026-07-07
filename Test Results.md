# Testing

## Login UI Design:

### General:

1. **Issue:** No validation for empty/invalid fields(email, password, confirmPassowrd) in the Forgot Passowrd flow
   **Solution:** Added 'if' checks to alert the user if fields were empty

### Google Sign-In:

1.  **Issue:** Unable to download pods for the library
    **Solution:** Added 'use_modular_headers!' in ios/Podfile

2.  **Issue:** RNGoogleSignin: failed to determine clientID - GoogleService-Info.plist was not found and iosClientId was not provided
    **Solution:** Pass the iOS Client ID from Google Cloud Console to GoogleSignIn.configure() block
