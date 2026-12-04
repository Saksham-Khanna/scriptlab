import React, { useEffect, useState } from 'react';
import { StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { Text, View } from '@/components/Themed';
import { api } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';

export default function DashboardScreen() {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    const endpoint = user.role === 'instructor' ? '/dashboard/instructor' : '/dashboard/student';
    api<any>(endpoint)
      .then((data) => setDashboardData(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Please Log In</Text>
        <Text style={styles.subtitle}>Go to the Profile tab to log into your ScriptLab account.</Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.headerTitle}>Welcome back, {user.name}!</Text>
      <Text style={styles.roleBadge}>Role: {user.role.toUpperCase()}</Text>

      {dashboardData && (
        <View style={styles.statsContainer}>
          {user.role === 'student' ? (
            <>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{dashboardData.enrolledCourses?.length || 0}</Text>
                <Text style={styles.statLabel}>Enrolled Courses</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{dashboardData.pendingAssignments?.length || 0}</Text>
                <Text style={styles.statLabel}>Pending Assignments</Text>
              </View>
            </>
          ) : (
            <>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{dashboardData.coursesTeaching?.length || 0}</Text>
                <Text style={styles.statLabel}>Courses Teaching</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{dashboardData.pendingSubmissions?.length || 0}</Text>
                <Text style={styles.statLabel}>Pending Reviews</Text>
              </View>
            </>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  roleBadge: {
    fontSize: 12,
    color: '#4b5563',
    marginBottom: 16,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#4b5563',
    textAlign: 'center',
  },
  errorText: {
    color: 'red',
  },
});
