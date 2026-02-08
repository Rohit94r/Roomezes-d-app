import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function Printing() {
  const printers = [
    { id: 1, name: 'Library Printer', status: 'Online', queue: 0 },
    { id: 2, name: 'Block A Printer', status: 'Offline', queue: 5 },
  ];

  const recentFiles = [
    { id: 1, name: 'Assignment_1.pdf', pages: 12, date: 'Today, 10:30 AM', status: 'Printed' },
    { id: 2, name: 'Resume.docx', pages: 2, date: 'Yesterday', status: 'Printed' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Print Documents</Text>
        <Text style={styles.subtitle}>Select a file to print</Text>
      </View>

      <TouchableOpacity style={styles.uploadButton}>
        <Text style={styles.uploadIcon}>☁️</Text>
        <Text style={styles.uploadText}>Upload File</Text>
        <Text style={styles.uploadSub}>PDF, DOCX, JPG supported</Text>
      </TouchableOpacity>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Printer Status</Text>
        {printers.map((p) => (
          <View key={p.id} style={styles.printerCard}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.printerIcon}>🖨️</Text>
              <View>
                <Text style={styles.printerName}>{p.name}</Text>
                <Text style={styles.printerQueue}>{p.queue} jobs in queue</Text>
              </View>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: p.status === 'Online' ? '#D1FAE5' : '#FEE2E2' }]}>
              <Text style={[styles.statusText, { color: p.status === 'Online' ? '#059669' : '#DC2626' }]}>{p.status}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Prints</Text>
        {recentFiles.map((file) => (
          <View key={file.id} style={styles.fileCard}>
            <Text style={styles.fileIcon}>📄</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.fileName}>{file.name}</Text>
              <Text style={styles.fileInfo}>{file.pages} pages • {file.date}</Text>
            </View>
            <Text style={styles.fileStatus}>{file.status}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  uploadButton: {
    margin: 20,
    borderWidth: 2,
    borderColor: '#EF4444',
    borderStyle: 'dashed',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
  },
  uploadIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  uploadText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#EF4444',
  },
  uploadSub: {
    fontSize: 14,
    color: '#999',
    marginTop: 5,
  },
  section: {
    padding: 20,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  printerCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  printerIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  printerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  printerQueue: {
    fontSize: 12,
    color: '#666',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  fileCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  fileIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  fileName: {
    fontSize: 16,
    color: '#333',
  },
  fileInfo: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  fileStatus: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
  },
});
