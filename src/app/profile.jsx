import React, { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Redirect, router } from 'expo-router';
import DashboardShell from '../components/navigation/DashboardShell';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../providers/AuthProvider';
import { useTheme } from '../providers/ThemeProvider';
import { uploadImageToImgBB } from '../services/imgbb';
import { typography } from '../theme/typography';
import { formatRole, splitDisplayName } from '../utils/profile';

export default function ProfileScreen() {
  const { theme } = useTheme();
  const { user, userData, updateUserProfile } = useAuth();
  const nameParts = splitDisplayName(userData?.fullName);
  const [firstName, setFirstName] = useState(userData?.firstName || nameParts.firstName);
  const [lastName, setLastName] = useState(userData?.lastName || nameParts.lastName);
  const [photoURL, setPhotoURL] = useState(userData?.photoURL || '');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const nextNameParts = splitDisplayName(userData?.fullName);
    setFirstName(userData?.firstName || nextNameParts.firstName);
    setLastName(userData?.lastName || nextNameParts.lastName);
    setPhotoURL(userData?.photoURL || '');
  }, [userData]);

  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  const previewProfile = {
    ...userData,
    firstName,
    lastName,
    photoURL,
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Permission needed', 'Please allow photo library access to upload a profile picture.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      mediaTypes: ['images'],
      quality: 0.8,
    });

    if (result.canceled || !result.assets?.[0]?.uri) return;

    setUploading(true);
    try {
      const uploadedUrl = await uploadImageToImgBB(result.assets[0].uri);
      setPhotoURL(uploadedUrl);
      await updateUserProfile({ firstName, lastName, photoURL: uploadedUrl });
      Alert.alert('Updated', 'Profile picture uploaded successfully.');
    } catch (error) {
      Alert.alert('Upload failed', error.message);
    } finally {
      setUploading(false);
    }
  };

  const saveProfile = async () => {
    if (!firstName.trim()) {
      Alert.alert('Missing name', 'First name is required.');
      return;
    }

    setSaving(true);
    try {
      await updateUserProfile({ firstName, lastName, photoURL });
      Alert.alert('Saved', 'Your profile settings have been updated.');
    } catch (error) {
      Alert.alert('Update failed', error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardShell title="Profile Settings">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboard}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={[styles.avatarPanel, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Avatar userData={previewProfile} size={104} />
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={pickImage}
              disabled={uploading || saving}
              style={[styles.uploadButton, { backgroundColor: theme.primary }]}
            >
              <MaterialCommunityIcons name="camera-plus-outline" size={20} color={theme.white} />
              <Text style={[styles.uploadText, { color: theme.white, fontFamily: typography.fontFamily.secondary }]}>
                {uploading ? 'Uploading...' : 'Upload Photo'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.form}>
            <Input label="First Name" value={firstName} onChangeText={setFirstName} placeholder="First name" />
            <Input label="Last Name" value={lastName} onChangeText={setLastName} placeholder="Last name" />
            <Input label="Email" value={userData?.email || user.email || ''} editable={false} />

            <View style={styles.field}>
              <Text style={[styles.label, { color: theme.text, fontFamily: typography.fontFamily.primary }]}>
                Role
              </Text>
              <View style={[styles.readOnlyBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <MaterialCommunityIcons name="shield-account-outline" size={20} color={theme.primary} />
                <Text style={[styles.readOnlyText, { color: theme.text, fontFamily: typography.fontFamily.secondary }]}>
                  {formatRole(userData?.role)}
                </Text>
              </View>
            </View>

            <Button
              title={saving ? 'Saving...' : 'Save Changes'}
              onPress={saveProfile}
              disabled={saving || uploading}
              variant="primary"
              icon="content-save-outline"
              style={styles.saveButton}
            />

            <Button
              title="Back to Dashboard"
              onPress={() => router.replace('/')}
              variant="outline"
              icon="arrow-left"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </DashboardShell>
  );
}

const styles = StyleSheet.create({
  keyboard: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 36,
  },
  avatarPanel: {
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 24,
    padding: 20,
  },
  uploadButton: {
    alignItems: 'center',
    borderRadius: 8,
    flexDirection: 'row',
    gap: 8,
    marginTop: 16,
    minHeight: 44,
    paddingHorizontal: 18,
  },
  uploadText: {
    fontSize: 15,
    fontWeight: '700',
  },
  form: {
    width: '100%',
  },
  field: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  readOnlyBox: {
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    minHeight: 56,
    paddingHorizontal: 16,
  },
  readOnlyText: {
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    marginTop: 8,
  },
});
