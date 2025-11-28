import React, { useState } from 'react';
import {
  View,
  Button,
  Image,
  StyleSheet,
  Alert,
  Text,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import TextRecognition from '@react-native-ml-kit/text-recognition';

const RCScanner = () => {
  const [imageUri, setImageUri] = useState(null);
  const [loading, setLoading] = useState(false);
  const [rcDetails, setRcDetails] = useState(null);

  const pickImage = () => {
    const options = { mediaType: 'photo', quality: 1 };

    launchImageLibrary(options, async (response) => {
      if (response.didCancel) {
        Alert.alert('Cancelled', 'No image selected');
      } else if (response.errorCode) {
        Alert.alert('Error', response.errorMessage);
      } else {
        const selectedImage = response.assets[0];
        setImageUri(selectedImage.uri);
        setRcDetails(null);
        setLoading(true);

        try {
          const result = await TextRecognition.recognize(selectedImage.uri);
          const text = result.text
            .replace(/\n/g, ' ')
            .replace(/\s+/g, ' ')
            .toUpperCase();

          const extracted = extractRCDetails(text);
          setRcDetails(extracted);
        } catch (error) {
          console.error('Text Recognition Error:', error);
          Alert.alert('Error', 'Failed to recognize text');
        } finally {
          setLoading(false);
        }
      }
    });
  };

  const extractRCDetails = (text) => {
    const registrationNo =
      text.match(/REG\.?\s*NO[:\-]?\s*([A-Z]{2}\d{1,3}[A-Z]?\s?\d{3,4})/)?.[1] ||
      text.match(/([A-Z]{2}\d{1,3}[A-Z]?\s?\d{3,4})/)?.[0] ||
      'Not Present';

    const engineNo =
      text.match(/ENGINE\s*NO[:\-]?\s*([A-Z0-9]+)/)?.[1] || 'Not Present';

    const chassisNo =
      text.match(/CHASSIS\s*NO[:\-]?\s*([A-Z0-9]+)/)?.[1] || 'Not Present';

    const ownerName =
      text.match(/OWNER\s*NAME[:\-]?\s*([A-Z\s\.]+)/)?.[1]?.trim() || 'Not Present';

    return { registrationNo, engineNo, ownerName, chassisNo };
  };

  const clearResults = () => {
    setImageUri(null);
    setRcDetails(null);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>RC Details Extractor</Text>

      <TouchableOpacity style={styles.pickButton} onPress={pickImage}>
        <Text style={styles.pickButtonText}>Pick RC Image from Gallery</Text>
      </TouchableOpacity>

      {loading && (
        <View style={{ marginTop: 20 }}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={{ marginTop: 10, color: '#555' }}>Reading RC details...</Text>
        </View>
      )}

      {imageUri && !loading && (
        <View style={styles.card}>
          <Image source={{ uri: imageUri }} style={styles.image} />

          {rcDetails && (
            <View style={styles.detailsContainer}>
              <Text style={styles.field}>
                <Text style={styles.label}>Registration No: </Text>
                {rcDetails.registrationNo}
              </Text>
              <Text style={styles.field}>
                <Text style={styles.label}>Engine No: </Text>
                {rcDetails.engineNo}
              </Text>
              <Text style={styles.field}>
                <Text style={styles.label}>Owner Name: </Text>
                {rcDetails.ownerName}
              </Text>
              <Text style={styles.field}>
                <Text style={styles.label}>Chassis No: </Text>
                {rcDetails.chassisNo}
              </Text>
            </View>
          )}

          <TouchableOpacity style={styles.clearButton} onPress={clearResults}>
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F9FAFB',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
    color: '#222',
  },
  pickButton: {
    marginTop: 25,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  pickButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  card: {
    width: '95%',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginTop: 25,
    padding: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    resizeMode: 'cover',
    marginBottom: 20,
  },
  detailsContainer: {
    marginBottom: 10,
  },
  label: {
    fontWeight: '600',
    color: '#007AFF',
  },
  field: {
    fontSize: 16,
    marginVertical: 4,
    color: '#333',
  },
  clearButton: {
    marginTop: 10,
    alignSelf: 'center',
    backgroundColor: '#FF3B30',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  clearText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default RCScanner;
