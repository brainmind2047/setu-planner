# Setu Android build

Built by `.github/workflows/android.yml` with Bubblewrap (Trusted Web Activity).

- Package: `com.brainmindacd.setu`
- Signed with the permanent upload key from the repo secrets `SETU_KEYSTORE_B64` and `SETU_KEY_PASSWORD` (never committed).
- Each run sets the version code to the run number and publishes `setu.apk` (direct install) and `setu.aab` (Google Play) as a GitHub release.
- Upload key SHA-256: 97:BC:21:7F:FE:C3:57:EC:0D:AB:3E:52:C7:6D:1C:4E:12:B1:D7:8A:A1:32:97:B4:87:57:98:63:8B:36:12:3C
