import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { collection, deleteDoc, doc, onSnapshot } from 'firebase/firestore';
import DashboardShell from '../../components/navigation/DashboardShell';
import Avatar from '../../components/ui/Avatar';
import { useAuth } from '../../providers/AuthProvider';
import { useTheme } from '../../providers/ThemeProvider';
import { db } from '../../services/firebase';
import { typography } from '../../theme/typography';
import { formatRole } from '../../utils/profile';

export default function AdminUsersScreen() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'users'),
      (snapshot) => {
        const nextUsers = snapshot.docs
          .map((item) => ({ id: item.id, ...item.data() }))
          .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));

        setUsers(nextUsers);
        setLoading(false);
      },
      (error) => {
        Alert.alert('Unable to load users', error.message);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const confirmDelete = (selectedUser) => {
    if (selectedUser.uid === user?.uid || selectedUser.id === user?.uid) {
      Alert.alert('Action blocked', 'You cannot delete your own admin profile from this screen.');
      return;
    }

    Alert.alert(
      'Delete user?',
      `This will remove ${selectedUser.fullName || selectedUser.email || 'this user'} from the app users list.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteUser(selectedUser),
        },
      ]
    );
  };

  const deleteUser = async (selectedUser) => {
    setDeletingId(selectedUser.id);
    try {
      await deleteDoc(doc(db, 'users', selectedUser.id));
    } catch (error) {
      Alert.alert('Delete failed', error.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <DashboardShell title="Registered Users">
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={[styles.title, { color: theme.text, fontFamily: typography.fontFamily.primary }]}>
              Users
            </Text>
            <Text style={[styles.subtitle, { color: theme.textMuted, fontFamily: typography.fontFamily.secondary }]}>
              View registered profiles and their assigned roles.
            </Text>
          </View>
          <View style={[styles.countBadge, { backgroundColor: `${theme.primary}18` }]}>
            <Text style={[styles.countText, { color: theme.primary, fontFamily: typography.fontFamily.secondary }]}>
              {users.length}
            </Text>
          </View>
        </View>

        {loading ? (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color={theme.primary} />
          </View>
        ) : users.length === 0 ? (
          <View style={[styles.empty, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <MaterialCommunityIcons name="account-off-outline" size={34} color={theme.textMuted} />
            <Text style={[styles.emptyText, { color: theme.textMuted, fontFamily: typography.fontFamily.secondary }]}>
              No registered users found.
            </Text>
          </View>
        ) : (
          <View style={styles.list}>
            {users.map((item) => {
              const isSelf = item.uid === user?.uid || item.id === user?.uid;
              const isDeleting = deletingId === item.id;

              return (
                <View
                  key={item.id}
                  style={[styles.userRow, { backgroundColor: theme.surface, borderColor: theme.border }]}
                >
                  <Avatar userData={item} size={48} />
                  <View style={styles.userInfo}>
                    <Text style={[styles.name, { color: theme.text, fontFamily: typography.fontFamily.primary }]}>
                      {item.fullName || 'Unnamed User'}
                    </Text>
                    <Text style={[styles.email, { color: theme.textMuted, fontFamily: typography.fontFamily.secondary }]}>
                      {item.email || 'No email'}
                    </Text>
                    <View style={[styles.roleBadge, { borderColor: theme.border }]}>
                      <MaterialCommunityIcons name="shield-account-outline" size={15} color={theme.primary} />
                      <Text style={[styles.roleText, { color: theme.primary, fontFamily: typography.fontFamily.secondary }]}>
                        {formatRole(item.role)}
                      </Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    activeOpacity={0.8}
                    disabled={isSelf || isDeleting}
                    onPress={() => confirmDelete(item)}
                    style={[
                      styles.deleteButton,
                      {
                        backgroundColor: isSelf ? theme.border : `${theme.error}14`,
                        opacity: isDeleting ? 0.6 : 1,
                      },
                    ]}
                  >
                    <MaterialCommunityIcons
                      name={isDeleting ? 'loading' : 'trash-can-outline'}
                      size={22}
                      color={isSelf ? theme.textMuted : theme.error}
                    />
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </DashboardShell>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    paddingBottom: 36,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 21,
    maxWidth: 260,
  },
  countBadge: {
    alignItems: 'center',
    borderRadius: 8,
    minWidth: 48,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  countText: {
    fontSize: 18,
    fontWeight: '700',
  },
  loading: {
    alignItems: 'center',
    minHeight: 180,
    justifyContent: 'center',
  },
  empty: {
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    gap: 10,
    padding: 28,
  },
  emptyText: {
    fontSize: 15,
    textAlign: 'center',
  },
  list: {
    gap: 12,
  },
  userRow: {
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    padding: 14,
  },
  userInfo: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 3,
  },
  email: {
    fontSize: 13,
    marginBottom: 8,
  },
  roleBadge: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  roleText: {
    fontSize: 12,
    fontWeight: '700',
  },
  deleteButton: {
    alignItems: 'center',
    borderRadius: 8,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
});
