import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  const HoverableButton = ({ title }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
      <TouchableOpacity
        style={[styles.button, isHovered && styles.buttonHover]}
        activeOpacity={0.6}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Image
          source={require('../assests/coffee.png')}
          style={styles.cupImage}
          resizeMode="contain"
        />
        <Text style={styles.buttonText}>{title}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" />
      <ImageBackground style={styles.background} resizeMode="cover">
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Top Row */}
          <View style={styles.topRow}>
            <Image
              source={require('../assests/Ellipse 3.png')}
              style={styles.coffeeImage}
              resizeMode="contain"
            />
            <View style={styles.centerGroup}>
              <Image
                source={require('../assests/Map.png')}
                style={styles.mapImage}
              />
              <Text style={styles.headerText}>Indiahghjs,Asiandbxsnm</Text>
            </View>
            <Image
              source={require('../assests/Bell.png')}
              style={styles.bellImage}
            />
          </View>

          <Text style={styles.subText}>Good Morning Dgliger..</Text>

          <TouchableOpacity
            style={styles.searchButton}
            onPress={() => navigation.navigate('About')}
          >
            <Image
              source={require('../assests/SearchBar.png')}
              style={styles.searchIcon}
            />
            <Text style={styles.searchButtonText}>Search Coffee...</Text>
            <Image
              source={require('../assests/Menu.png')}
              style={styles.menuIcon}
            />
          </TouchableOpacity>

         
          <Text style={styles.CategoryText}>Categories....</Text>

       
          <View style={styles.categoryRow}>
            <HoverableButton title="Cappuccino" />
            <HoverableButton title="Coffee" />
            <HoverableButton title="Expresso" />
            <HoverableButton title="Cold Coffee" />
          </View>

         
          <View style={styles.cardsContainer}>
            {[
              { id: 1, text: 'Capuccino with Sugar', img: require('../assests/Mask Group-1.png') },
              { id: 2, text: 'Capuccino with Sugar', img: require('../assests/Mask Group-2.png') },
              { id: 3, text: 'Capuccino with Sugar', img: require('../assests/Mask Group.png') },
            ].map(({ id, text, img }) => (
              <View key={id} style={styles.card}>
                <Image source={img} style={styles.cardImage} resizeMode="cover" />
                <Text style={styles.cardText}>{text}</Text>
                <Text style={styles.cardText}>R$ 500</Text>
                <TouchableOpacity style={styles.addButton} activeOpacity={0.7}>
                  <Image
                    source={require('../assests/Vector.png')}
                    style={styles.plusIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
            ))}
          </View>

          <Text style={styles.specialText}>Special Offer</Text>

         
          <View style={styles.specialOfferRow}>
            {[1, 2].map((item) => (
              <View key={item} style={styles.specialCard}>
                <Image
                  source={require('../assests/Mask Group-1.png')}
                  style={styles.specialCardImage}
                  resizeMode="cover"
                />
                <View style={styles.specialCardTextContainer}>
                  <Text style={styles.specialCardTitle}>Flat 50% OFF</Text>
                  <Text style={styles.specialCardSubtitle}>On all cappuccinos</Text>
                </View>
                <TouchableOpacity style={styles.specialAddButton}>
                  <Image
                    source={require('../assests/Vector.png')}
                    style={styles.plusIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
            ))}
          </View>
          
<View style={styles.navFooter}>
  <TouchableOpacity style={styles.navItem} onPress={() => alert('Home')}>
    <Text style={styles.navIcon}>🏠</Text>
    <Text style={styles.navLabel}>Home</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.navItem} onPress={() => alert('Coffee')}>
    <Text style={styles.navIcon}>☕</Text>
    <Text style={styles.navLabel}>Coffee</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.navItem} onPress={() => alert('Menu')}>
    <Text style={styles.navIcon}>☰</Text>
    <Text style={styles.navLabel}>Menu</Text>
  </TouchableOpacity>
</View>

        </ScrollView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    backgroundColor: '#fff',
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  coffeeImage: {
    width: 40,
    height: 40,
  },
  centerGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mapImage: {
    width: 30,
    height: 30,
    marginRight: 8,
  },
  headerText: {
    fontSize: 14,
    color: '#000',
  },
  bellImage: {
    width: 25,
    height: 25,
  },
  subText: {
    fontSize: 16,
    color: '#000',
    marginBottom: 30,
  },
  searchButton: {
    flexDirection: 'row',
    backgroundColor: '#ccc',
    paddingVertical: 16,
    paddingHorizontal: 25,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '95%',
    alignSelf: 'center',
    cursor: 'pointer',
  },
  searchIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
    resizeMode: 'contain',
  },
  searchButtonText: {
    flex: 1,
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  menuIcon: {
    width: 20,
    height: 20,
    marginLeft: 10,
    resizeMode: 'contain',
  },
  CategoryText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 40,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },
  button: {
    backgroundColor: '#f5f5f5ff',
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 15,
    marginRight: 5,
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
  },
  buttonHover: {
    backgroundColor: '#b3d9b3',
  },
  buttonText: {
    color: '#1c3b1bff',
    fontSize: 16,
    fontWeight: '600',
  },
  cupImage: {
    width: 24,
    height: 24,
    marginRight: 6,
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
    paddingHorizontal: 10,
  },
  card: {
    width: 152,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    marginHorizontal: 5,
    paddingBottom: 40,
    position: 'relative',
    alignItems: 'center',
    overflow: 'hidden',
    height: 180,
  },
  cardImage: {
    width: '100%',
    height: '60%',
    borderRadius: 15,
  },
  cardText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 8,
    textAlign: 'left',
    alignSelf: 'flex-start',
    paddingLeft: 10,
  },
  addButton: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: '#71e26dff',
    padding: 8,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusIcon: {
    width: 20,
    height: 20,
  },
  specialText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 10,
  },
  specialOfferRow: {
    flexDirection: 'column',
    gap: 15,
  },
  specialCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e5f5e5',
    borderRadius: 15,
    padding: 10,
    marginBottom: 15,
    position: 'relative',
  },
  specialCardImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  specialCardTextContainer: {
    flex: 1,
    paddingLeft: 15,
  },
  specialCardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2a2a2a',
  },
  specialCardSubtitle: {
    fontSize: 14,
    color: '#555',
  },
  specialAddButton: {
    backgroundColor: '#71e26dff',
    padding: 8,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navFooter: {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',
  backgroundColor: '#4B2E00',
  paddingVertical: 12,
  borderTopWidth: 1,
  borderTopColor: '#6F4E37',
  zIndex: 1000,
},

navItem: {
  alignItems: 'center',
},

navIcon: {
  fontSize: 22,
  color: '#FFF8DC',
},

navLabel: {
  fontSize: 12,
  color: '#FFEBCD',
  marginTop: 2,
},

});
