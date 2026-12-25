plugins { id("com.android.application") }

android {
    namespace = "com.myg.kablokesit"
    compileSdk = 37
    defaultConfig {
        applicationId = "com.myg.kablokesit"
        minSdk = 24
        targetSdk = 36
        versionCode = 1
        versionName = "1.0.0"
    }
    // Uygulamanın tamamı ortak web klasörüdür.
    sourceSets["main"].assets.directories.add("../../web")
    val ks = System.getenv("MYG_KEYSTORE_FILE")
    signingConfigs {
        if (ks != null) create("release") {
            storeFile = file(ks)
            storePassword = System.getenv("MYG_KEYSTORE_PASSWORD")
            keyAlias = "kablokesit"
            keyPassword = System.getenv("MYG_KEYSTORE_PASSWORD")
        }
    }
    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"))
            if (ks != null) signingConfig = signingConfigs["release"]
        }
    }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
}

dependencies { implementation("androidx.webkit:webkit:1.18.0") }
