import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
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

interface SignUpScreenProps {
  onRegister: (user: User) => void;
  onSwitchToLogin: () => void;
}

interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
  placeholder: string;
}

const COUNTRIES: Country[] = [
  {
    code: 'PK',
    name: 'Pakistan',
    dialCode: '+92',
    flag: '🇵🇰',
    placeholder: '300 1234567',
  },
  {
    code: 'US',
    name: 'United States',
    dialCode: '+1',
    flag: '🇺🇸',
    placeholder: '(454) 726-0592',
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    dialCode: '+44',
    flag: '🇬🇧',
    placeholder: '7911 123456',
  },
  {
    code: 'AE',
    name: 'United Arab Emirates',
    dialCode: '+971',
    flag: '🇦🇪',
    placeholder: '50 123 4567',
  },
  {
    code: 'SA',
    name: 'Saudi Arabia',
    dialCode: '+966',
    flag: '🇸🇦',
    placeholder: '50 123 4567',
  },
  {
    code: 'CA',
    name: 'Canada',
    dialCode: '+1',
    flag: '🇨🇦',
    placeholder: '(416) 555-0199',
  },
  {
    code: 'IN',
    name: 'India',
    dialCode: '+91',
    flag: '🇮🇳',
    placeholder: '98765 43210',
  },
  {
    code: 'DK',
    name: 'Denmark',
    dialCode: '+45',
    flag: '🇩🇰',
    placeholder: '20 12 34 56',
  },
];

const CalendarIcon = () => (
  <View style={iconStyles.calendarOuter}>
    <View style={iconStyles.calendarHeader} />
    <View style={iconStyles.calendarDotsRow}>
      <View style={iconStyles.calendarDot} />
      <View style={iconStyles.calendarDot} />
      <View style={iconStyles.calendarDot} />
    </View>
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

const SignUpScreen: React.FC<SignUpScreenProps> = ({
  onRegister,
  onSwitchToLogin,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<Country>(COUNTRIES[0]);
  const [countryModalVisible, setCountryModalVisible] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = () => {
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phoneNumber.trim();

    if (!trimmedName || !trimmedEmail || !password.trim()) {
      Alert.alert(
        'Missing Information',
        'Please fill in Full Name, Email, and Password to register.',
      );
      return;
    }

    onRegister({
      fullName: trimmedName,
      email: trimmedEmail,
      password,
      birthDate: birthDate.trim() || undefined,
      phoneNumber: trimmedPhone
        ? `${selectedCountry.dialCode} ${trimmedPhone}`
        : undefined,
    });

    setFullName('');
    setEmail('');
    setBirthDate('');
    setPhoneNumber('');
    setPassword('');
  };

  const handleSelectCountry = (country: Country) => {
    setSelectedCountry(country);
    setCountryModalVisible(false);
  };

  const phoneCountryAddon = (
    <TouchableOpacity
      onPress={() => setCountryModalVisible(true)}
      style={iconStyles.phoneAddonRow}
      activeOpacity={0.7}
      hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}>
      <Text style={iconStyles.flagEmoji}>{selectedCountry.flag}</Text>
      <Text style={iconStyles.dialCodeText}>{selectedCountry.dialCode}</Text>
      <Text style={iconStyles.chevron}>⌄</Text>
      <View style={iconStyles.verticalDivider} />
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.topSection}>
          <TouchableOpacity
            onPress={onSwitchToLogin}
            style={styles.backButton}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Sign up</Text>
          <Text style={styles.subtitle}>Create an account to continue!</Text>

          <View style={styles.form}>
            <CustomInput
              label="Full Name"
              placeholder="Lois Becket"
              value={fullName}
              onChangeText={setFullName}
              autoCapitalize="words"
            />

            <CustomInput
              label="Email"
              placeholder="Loisbecket@gmail.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <CustomInput
              label="Birth of date"
              placeholder="18/03/2024"
              value={birthDate}
              onChangeText={setBirthDate}
              rightIcon={<CalendarIcon />}
            />

            <CustomInput
              label="Phone Number"
              placeholder={selectedCountry.placeholder}
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              keyboardType="phone-pad"
              leftAddon={phoneCountryAddon}
            />

            <CustomInput
              label="Set Password"
              placeholder="*******"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              rightIcon={<EyeIcon visible={showPassword} />}
              onRightIconPress={() => setShowPassword(prev => !prev)}
            />

            <CustomButton
              title="Register"
              onPress={handleRegister}
              style={styles.registerButton}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={onSwitchToLogin} activeOpacity={0.7}>
            <Text style={styles.footerLink}>Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal
        visible={countryModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setCountryModalVisible(false)}>
        <TouchableOpacity
          style={modalStyles.overlay}
          activeOpacity={1}
          onPress={() => setCountryModalVisible(false)}>
          <TouchableOpacity
            style={modalStyles.sheet}
            activeOpacity={1}
            onPress={() => {}}>
            <View style={modalStyles.header}>
              <Text style={modalStyles.title}>Select Country</Text>
              <TouchableOpacity
                onPress={() => setCountryModalVisible(false)}
                activeOpacity={0.7}>
                <Text style={modalStyles.closeText}>Close</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {COUNTRIES.map(country => {
                const isSelected = country.code === selectedCountry.code;
                return (
                  <TouchableOpacity
                    key={country.code}
                    onPress={() => handleSelectCountry(country)}
                    activeOpacity={0.7}
                    style={[
                      modalStyles.countryRow,
                      isSelected && modalStyles.countryRowSelected,
                    ]}>
                    <View style={modalStyles.countryLeft}>
                      <Text style={modalStyles.countryFlag}>
                        {country.flag}
                      </Text>
                      <Text
                        style={[
                          modalStyles.countryName,
                          isSelected && modalStyles.countryNameSelected,
                        ]}>
                        {country.name}
                      </Text>
                    </View>
                    <Text
                      style={[
                        modalStyles.countryDialCode,
                        isSelected && modalStyles.countryNameSelected,
                      ]}>
                      {country.dialCode}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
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
    paddingTop: 16,
    paddingBottom: 28,
    justifyContent: 'space-between',
  },
  topSection: {
    width: '100%',
  },
  backButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  backArrow: {
    fontSize: 22,
    color: '#1A1C1E',
    fontWeight: '500',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1A1C1E',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    color: '#6C7278',
    marginTop: 8,
    marginBottom: 24,
  },
  form: {
    width: '100%',
  },
  registerButton: {
    marginTop: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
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
  calendarOuter: {
    width: 16,
    height: 16,
    borderWidth: 1.4,
    borderColor: '#ACB5BB',
    borderRadius: 3,
    overflow: 'hidden',
    justifyContent: 'space-between',
    paddingBottom: 2,
  },
  calendarHeader: {
    height: 4,
    backgroundColor: '#ACB5BB',
  },
  calendarDotsRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  calendarDot: {
    width: 2,
    height: 2,
    borderRadius: 1,
    backgroundColor: '#ACB5BB',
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
  phoneAddonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flagEmoji: {
    fontSize: 18,
  },
  dialCodeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1C1E',
    marginLeft: 6,
  },
  chevron: {
    fontSize: 14,
    color: '#6C7278',
    marginLeft: 4,
    marginTop: -4,
  },
  verticalDivider: {
    width: 1,
    height: 22,
    backgroundColor: '#EDF1F3',
    marginLeft: 8,
  },
});

const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
    maxHeight: '60%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF1F3',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1C1E',
  },
  closeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1D61E7',
  },
  countryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  countryRowSelected: {
    backgroundColor: '#EEF4FF',
  },
  countryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryFlag: {
    fontSize: 20,
    marginRight: 12,
  },
  countryName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1A1C1E',
  },
  countryNameSelected: {
    color: '#1D61E7',
    fontWeight: '600',
  },
  countryDialCode: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6C7278',
  },
});

export default SignUpScreen;
