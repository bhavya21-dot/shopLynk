# Reasons Why Errors Occured:

## Google Sign-In:

1. **RNGoogleSignin:** failed to determine clientID - GoogleService-Info.plist was not found and iosClientId was not provided

   **Reason:** The reason for this error was that when the Google SDK booted up on native iOS, it had no iOS client ID so it was unable to locate the exact project the app belonged to. This is not the issue in Android as Android has Google Play services integrated in it's OS
