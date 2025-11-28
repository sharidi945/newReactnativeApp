import React, { useRef, useEffect, useState } from 'react';
import {
  Animated,
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  Easing,
} from 'react-native';

const { width } = Dimensions.get('window');

function FloatingBean({ delay, size, left, duration, top }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, {
          toValue: -20,
          duration: duration / 2,
          delay,
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: 0,
          duration: duration / 2,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [anim, delay, duration]);

  return (
    <Animated.View
      style={[
        styles.bean,
        {
          width: size,
          height: size,
          left,
          top,
          transform: [{ translateY: anim }],
          opacity: 0.8,
          position: 'absolute',
        },
      ]}
    />
  );
}


function SteamPuff({ delay, left }) {
  const translateY = useRef(new Animated.Value(20)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loopAnim = () => {
      translateY.setValue(20);
      opacity.setValue(0);
      Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(translateY, {
            toValue: -40,
            duration: 2500,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0.6,
            duration: 1200,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0,
            duration: 1300,
            delay: 1200,
            useNativeDriver: true,
          }),
        ]),
      ]).start(() => loopAnim());
    };
    loopAnim();
  }, [delay, opacity, translateY]);

  return (
    <Animated.View
      style={[
        styles.steamPuff,
        {
          left,
          transform: [{ translateY }],
          opacity,
        },
      ]}
    />
  );
}


function CoffeeCard({ title, description, delay }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        delay,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        delay,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(translateYAnim, {
        toValue: 0,
        delay,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim, translateYAnim, delay]);

  return (
    <Animated.View
      style={[
        styles.coffeeCard,
        {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }, { translateY: translateYAnim }],
        },
      ]}
    >
      <Text style={styles.coffeeTitle}>{title}</Text>
      <Text style={styles.coffeeDesc}>{description}</Text>
    </Animated.View>
  );
}


function AnimatedBackground() {
  const colorAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(colorAnim, {
        toValue: 1,
        duration: 10000,
        useNativeDriver: false,
      })
    ).start();
  }, [colorAnim]);

  const bgColor = colorAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['#4B2E00', '#6F4E37', '#4B2E00'], // dark coffee brown <-> lighter brown
  });

  return <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: bgColor }]} />;
}


function OrderButton() {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [scaleAnim]);

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }], marginVertical: 20 }}>
      <TouchableOpacity
        style={styles.orderButton}
        activeOpacity={0.8}
        onPress={() => alert('Order Placed! ☕️')}
      >
        <Text style={styles.orderButtonText}>Order Now</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}


const quotes = [
  "Life's too short for bad coffee.",
  'But first, coffee.',
  'Espresso yourself!',
  'A yawn is a silent scream for coffee.',
  'Coffee — because adulting is hard.',
  'Coffee is a hug in a mug.',
];

export default function CoffeePage() {
  const fadeInText = useRef(new Animated.Value(0)).current;
  const [quoteIndex, setQuoteIndex] = useState(0);
  const quoteFade = useRef(new Animated.Value(1)).current;


  useEffect(() => {
    Animated.timing(fadeInText, {
      toValue: 1,
      duration: 1500,
      delay: 1000,
      useNativeDriver: true,
    }).start();
  }, [fadeInText]);

  
  useEffect(() => {
    const interval = setInterval(() => {
      Animated.sequence([
        Animated.timing(quoteFade, { toValue: 0, duration: 700, useNativeDriver: true }),
        Animated.timing(quoteFade, { toValue: 1, duration: 700, useNativeDriver: true }),
      ]).start();
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [quoteFade]);

  return (
    <>
      <AnimatedBackground />

      <View style={styles.container}>
       
        <FloatingBean size={30} left={width * 0.1} top={100} duration={4000} delay={0} />
        <FloatingBean size={25} left={width * 0.5} top={200} duration={3500} delay={500} />
        <FloatingBean size={40} left={width * 0.75} top={350} duration={4500} delay={300} />
        <FloatingBean size={20} left={width * 0.3} top={500} duration={3000} delay={700} />
        <FloatingBean size={35} left={width * 0.85} top={650} duration={5000} delay={200} />
        <FloatingBean size={28} left={width * 0.15} top={800} duration={4200} delay={400} />
        <FloatingBean size={22} left={width * 0.6} top={950} duration={3800} delay={600} />

       
        <View style={styles.steamContainer}>
          <SteamPuff delay={0} left={width * 0.45} />
          <SteamPuff delay={800} left={width * 0.5} />
          <SteamPuff delay={1600} left={width * 0.55} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
          <Animated.View style={[styles.welcomeBox, { opacity: fadeInText }]}>
            <Text style={styles.title}>Welcome to Coffee Bliss ☕️</Text>
            <Text style={styles.subtitle}>Your daily dose of warmth and flavor.</Text>
            <Animated.Text style={[styles.quoteText, { opacity: quoteFade }]}>
              "{quotes[quoteIndex]}"
            </Animated.Text>
          </Animated.View>

          <OrderButton />

      
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Our Coffee Selection</Text>
            <CoffeeCard
              title="Espresso"
              description="Strong and bold coffee shot for the perfect energy boost."
              delay={1200}
            />
            <CoffeeCard
              title="Cappuccino"
              description="Espresso with steamed milk and a fluffy foam topping."
              delay={1400}
            />
            <CoffeeCard
              title="Latte"
              description="Smooth espresso mixed with lots of steamed milk."
              delay={1600}
            />
            <CoffeeCard
              title="Cold Brew"
              description="Slow-steeped cold coffee for a refreshing taste."
              delay={1800}
            />
          </View>

       
          <View style={styles.storySection}>
            <Text style={styles.sectionTitleLight}>Our Story</Text>
            <Text style={styles.storyText}>
              Coffee Bliss was born out of a love for rich flavors and cozy moments. From the finest
              beans to your cup, we bring you the warmth of a perfect coffee experience every day.
            </Text>
          </View>

       
          <View style={styles.footer}>
            <Text style={styles.footerText}>© 2025 Coffee Bliss. All rights reserved.</Text>
          </View>
        </ScrollView>

       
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
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100, 
  },
  welcomeBox: {
    marginTop: 60,
    marginHorizontal: 25,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#331A00',
    shadowOpacity: 0.9,
    shadowRadius: 10,
    elevation: 10,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#fff5e6',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: '#ffebcd',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  quoteText: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: '600',
    color: '#fff9e1',
    textAlign: 'center',
  },
  coffeeCard: {
    backgroundColor: '#6F4E37',
    marginHorizontal: 25,
    marginVertical: 10,
    padding: 15,
    borderRadius: 15,
    shadowColor: '#3e2e1f',
    shadowOpacity: 0.8,
    shadowRadius: 7,
    elevation: 6,
  },
  coffeeTitle: {
    color: '#ffebcd',
    fontSize: 22,
    fontWeight: '700',
  },
  coffeeDesc: {
    marginTop: 6,
    color: '#d9b382',
    fontSize: 14,
  },
  section: {
    marginTop: 40,
  },
  sectionTitle: {
    marginHorizontal: 25,
    fontSize: 26,
    fontWeight: '700',
    color: '#ffdca3',
    textShadowColor: '#3b2600',
    textShadowRadius: 3,
  },
  sectionTitleLight: {
    marginHorizontal: 25,
    fontSize: 26,
    fontWeight: '700',
    color: '#ffefcc',
    textShadowColor: '#3b2600',
    textShadowRadius: 2,
  },
  storySection: {
    marginTop: 40,
    marginHorizontal: 25,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#331A00',
    shadowOpacity: 0.8,
    shadowRadius: 7,
    elevation: 5,
    marginBottom: 30,
  },
  storyText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#ffebcd',
    fontStyle: 'italic',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 100,
  },
  footerText: {
    color: '#a67c00',
    fontSize: 12,
  },
  bean: {
    backgroundColor: '#3e2e1f',
    borderRadius: 100,
    opacity: 0.7,
  },
  steamContainer: {
    position: 'absolute',
    top: 80,
    left: width / 2 - 30,
    width: 60,
    height: 80,
    zIndex: 5,
  },
  steamPuff: {
    position: 'absolute',
    width: 15,
    height: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderRadius: 12,
  },
  orderButton: {
    backgroundColor: '#d2691e',
    borderRadius: 30,
    paddingVertical: 15,
    paddingHorizontal: 70,
    alignSelf: 'center',
    shadowColor: '#bb7a34',
    shadowOpacity: 0.7,
    shadowRadius: 8,
    elevation: 10,
  },
  orderButtonText: {
    color: '#fff5e6',
    fontWeight: '700',
    fontSize: 18,
  },

  navFooter: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#4B2E00',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    shadowColor: '#331A00',
    shadowOpacity: 0.9,
    shadowRadius: 10,
    elevation: 15,
  },
  navItem: {
    alignItems: 'center',
  },
  navIcon: {
    fontSize: 24,
    color: '#ffebcd',
  },
  navLabel: {
    fontSize: 12,
    color: '#ffebcd',
    marginTop: 4,
  },
});
