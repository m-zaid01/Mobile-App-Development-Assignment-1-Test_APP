import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';
import { User } from '../types/user';

interface LoginScreenProps {
  users: User[];
  onSwitchToSignUp: () => void;
}

const LogoMark = () => (
  <View style={iconStyles.logoRow}>
    <View style={iconStyles.logoBadge}>
      <View style={iconStyles.logoPlusVertical} />
      <View style={iconStyles.logoPlusHorizontal} />
    </View>
    <Text style={iconStyles.logoText}>Logoipsum</Text>
  </View>
);

const EyeIcon = ({ visible }: { visible: boolean }) => (
  <View style={iconStyles.eyeWrapper}>
    <View style={iconStyles.eyeOutline}>
      <View style={iconStyles.eyePupil} />
    </View>
    {!visible ? <View style={iconStyles.eyeSlash} /> : null}
  </View>
);

const GoogleIcon = () => (
  <View style={iconStyles.googleCircle}>
    <Text style={iconStyles.googleLetter}>G</Text>
  </View>
);

const FacebookIcon = () => (
  <View style={iconStyles.facebookCircle}>
    <Text style={iconStyles.facebookLetter}>f</Text>
  </View>
);

const LoginScreen: React.FC<LoginScreenProps> = ({
  users,
  onSwitchToSignUp,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    const trimmedEmail = email.trim().toLowerCase();

    const matchedUser = users.find(
      user =>
        user.email.trim().toLowerCase() === trimmedEmail &&
        user.password === password,
    );

    if (matchedUser) {
      Alert.alert('Success', 'User login successfully');
    } else {
      Alert.alert('Error', 'User not found');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.topSection}>
          <LogoMark />

          <Text style={styles.title}>{'Sign in to your\nAccount'}</Text>
          <Text style={styles.subtitle}>
            Enter your email and password to log in
          </Text>

          <View style={styles.form}>
            <CustomInput
              label="Email"
              placeholder="Loisbecket@gmail.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <CustomInput
              label="Password"
              placeholder="*******"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              rightIcon={<EyeIcon visible={showPassword} />}
              onRightIconPress={() => setShowPassword(prev => !prev)}
            />

            <TouchableOpacity
              onPress={() =>
                Alert.alert(
                  'Forgot Password',
                  'Please sign up or use your registered email and password.',
                )
              }
              style={styles.forgotButton}
              activeOpacity={0.7}>
              <Text style={styles.forgotText}>Forgot Password ?</Text>
            </TouchableOpacity>

            <CustomButton
              title="Log In"
              onPress={handleLogin}
              style={styles.loginButton}
            />

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>Or</Text>
              <View style={styles.dividerLine} />
            </View>

            <CustomButton
              title="Continue with Google"
              variant="outline"
              leftIcon={<GoogleIcon />}
              onPress={() =>
                Alert.alert('Google Login', 'Google sign-in is not configured.')
              }
              style={styles.socialButton}
            />

            <CustomButton
              title="Continue with Facebook"
              variant="outline"
              leftIcon={<FacebookIcon />}
              onPress={() =>
                Alert.alert(
                  'Facebook Login',
                  'Facebook sign-in is not configured.',
                )
              }
              style={styles.socialButton}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={onSwitchToSignUp} activeOpacity={0.7}>
            <Text style={styles.footerLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 28,
    justifyContent: 'space-between',
  },
  topSection: {
    width: '100%',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1A1C1E',
    lineHeight: 40,
    letterSpacing: -0.5,
    marginTop: 24,
  },
  subtitle: {
    fontSize: 13,
    color: '#6C7278',
    marginTop: 10,
    marginBottom: 28,
  },
  form: {
    width: '100%',
  },
  forgotButton: {
    alignSelf: 'flex-end',
    marginTop: -4,
    marginBottom: 20,
  },
  forgotText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4D81E7',
  },
  loginButton: {
    marginBottom: 20,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#EDF1F3',
  },
  dividerText: {
    marginHorizontal: 14,
    fontSize: 12,
    color: '#6C7278',
  },
  socialButton: {
    marginBottom: 14,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 13,
    color: '#6C7278',
  },
  footerLink: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4D81E7',
  },
});

const iconStyles = StyleSheet.create({
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoBadge: {
    width: 22,
    height: 22,
    borderRadius: 6,
    backgroundColor: '#1D61E7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  logoPlusVertical: {
    position: 'absolute',
    width: 3,
    height: 10,
    borderRadius: 1.5,
    backgroundColor: '#FFFFFF',
  },
  logoPlusHorizontal: {
    position: 'absolute',
    width: 10,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#FFFFFF',
  },
  logoText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1C1E',
  },
  eyeWrapper: {
    width: 20,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eyeOutline: {
    width: 18,
    height: 11,
    borderRadius: 8,
    borderWidth: 1.4,
    borderColor: '#ACB5BB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  eyePupil: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#ACB5BB',
  },
  eyeSlash: {
    position: 'absolute',
    width: 20,
    height: 1.5,
    backgroundColor: '#ACB5BB',
    transform: [{ rotate: '-35deg' }],
  },
  googleCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#EA4335',
    justifyContent: 'center',
    alignItems: 'center',
  },
  googleLetter: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4285F4',
    lineHeight: 14,
  },
  facebookCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#1877F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  facebookLetter: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 15,
  },
});

export default LoginScreen;
