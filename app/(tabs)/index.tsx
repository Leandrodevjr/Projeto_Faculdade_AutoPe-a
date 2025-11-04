import React, { useState, useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, Text, ImageBackground, Dimensions, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const texts = [
  'Peças de Motor',
  'Acessórios Automotivos',
  'Pneus e Rodas',
  'Óleos e Lubrificantes',
  'Baterias e Elétricos',
];

const carouselImages = [
  require('../../assets/images/troca01.jpg'), 
  require('../../assets/images/troca02.jpg'), 
  require('../../assets/images/troca03.jpg'), 
  require('../../assets/images/troca04.jpg'), 
  require('../../assets/images/troca05.jpg'), 
];

export default function HomeScreen() {
  const [index, setIndex] = useState(0); 
  const crossFadeAnim = useRef(new Animated.Value(0)).current; 

  const nextIndex = (index + 1) % texts.length;
  const currentImageSource = carouselImages[index];
  const nextImageSource = carouselImages[nextIndex];

  const startTransition = () => {
    const hold = Animated.delay(2000); 

    const crossFade = Animated.timing(crossFadeAnim, {
        toValue: 1, 
        duration: 500,
        useNativeDriver: true,
    });

    Animated.sequence([
      hold,
      crossFade,
    ]).start(() => {
      setIndex(nextIndex);
      crossFadeAnim.setValue(0); 
    });
  };

  useEffect(() => {
    startTransition();
    
    return () => {
        crossFadeAnim.stopAnimation();
    };
  }, [index]); 

  const styleOld = {
      opacity: crossFadeAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 0], 
      }),
  };

  const styleNew = {
      opacity: crossFadeAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 1], 
      }),
  };

  return (
    <ImageBackground
      source={require('../../assets/images/fotofundo.jpg')}
      style={styles.backgroundContainer}
      resizeMode="cover"
    >
      <View style={styles.overlay}>

        <View style={styles.carouselWrapper}>
            <Animated.Image
                key={`image-${index}`} 
                source={currentImageSource} 
                style={[styles.carouselImage, styles.imagePosition, styleOld]}
                resizeMode="cover"
            />
            <Animated.Image
                key={`image-${nextIndex}`}
                source={nextImageSource} 
                style={[styles.carouselImage, styles.imagePosition, styleNew]}
                resizeMode="cover"
            />
        </View>

        <View style={styles.paginationDots}>
          {carouselImages.map((_, i) => (
            <Text
              key={i}
              style={[
                styles.dot,
                i === index ? styles.activeDot : styles.inactiveDot
              ]}
            >
              ●
            </Text>
          ))}
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>Bem-vindo à Peça Mania!</Text>
          <Text style={styles.subtitle}>Nós Somos Especialistas em venda de Peças e Acessorios Automotivos</Text>

          <LinearGradient
            colors={['#FF7E5F', '#db5010ff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientText}
          >
            <View style={styles.animatedTextWrapper}>
                <Animated.Text 
                    key={`text-${index}`}
                    style={[styles.typingText, styles.textPosition, styleOld]}
                >
                    {texts[index]}
                </Animated.Text>
                <Animated.Text 
                    key={`text-${nextIndex}`}
                    style={[styles.typingText, styles.textPosition, styleNew]}
                >
                    {texts[nextIndex]}
                </Animated.Text>
            </View>
          </LinearGradient>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  carouselWrapper: {
    width: 200,
    height: 200,
    marginBottom: 30, 
  },
  imagePosition: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  carouselImage: {
    width: 200,
    height: 200,
    borderRadius: 100,
    resizeMode: 'cover',
  },
  gradientText: {
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 10,
    width: '100%', 
    alignItems: 'center',
  },
  animatedTextWrapper: {
    height: 40, 
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textPosition: {
    position: 'absolute',
    textAlign: 'center',
  },
  typingText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
  },
  paginationDots: {
    flexDirection: 'row',
    marginBottom: 30,
    marginTop: -20,
  },
  dot: {
    fontSize: 18,
    color: '#ccc',
    marginHorizontal: 4,
  },
  activeDot: {
    color: '#FF7E5F',
  },
  inactiveDot: {
    color: '#888',
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
    color: '#E0E0E0',
    textAlign: 'center',
  },
});