import React, { useState, useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, Text, ImageBackground, Dimensions, Image } from 'react-native';

const { width, height } = Dimensions.get('window');

const texts = [
  'Peças de Motor',
  'Acessórios Automotivos',
  'Pneus e Rodas',
  'Óleos e Lubrificantes',
  'Baterias e Elétricos',
];

const carouselImages = [
  require('../../../assets/images/troca01.jpg'), 
  require('../../../assets/images/troca02.jpg'), 
  require('../../../assets/images/troca03.jpg'), 
  require('../../../assets/images/troca04.jpg'), 
  require('../../../assets/images/troca05.jpg'), 
];

export default function HomeScreen() {
  const [index, setIndex] = useState(0); 
  const crossFadeAnim = useRef(new Animated.Value(0)).current; 

  const nextIndex = (index + 1) % texts.length;
  const currentImageSource = carouselImages[index];
  const nextImageSource = carouselImages[nextIndex];

  const startTransition = () => {
    const hold = Animated.delay(3000);

    const crossFade = Animated.timing(crossFadeAnim, {
        toValue: 1, 
        duration: 800,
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
      transform: [{
        scale: crossFadeAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 0.9],
        })
      }]
  };

  const styleNew = {
      opacity: crossFadeAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 1], 
      }),
      transform: [{
        scale: crossFadeAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.9, 1],
        })
      }]
  };

  return (
    <ImageBackground
      source={require('../../../assets/images/fotofundo.jpg')}
      style={styles.backgroundContainer}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.mainContainer}>
          
          {/* Carrossel de Imagens */}
          <View style={styles.carouselContainer}>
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
              
              {/* Efeito de brilho */}
              <View style={styles.imageGlow} />
            </View>

            {/* Indicadores de Página */}
            <View style={styles.paginationDots}>
              {carouselImages.map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.dotContainer,
                    i === index && styles.activeDotContainer
                  ]}
                >
                  <View style={[
                    styles.dot,
                    i === index ? styles.activeDot : styles.inactiveDot
                  ]} />
                </View>
              ))}
            </View>
          </View>

          {/* Container de Textos */}
          <View style={styles.textContainer}>
            <Text style={styles.title}>Bem-vindo à Peça Mania!</Text>
            <Text style={styles.subtitle}>
              Nós Somos Especialistas em venda de Peças e Acessórios Automotivos
            </Text>

            {/* Texto animado SEM DEGRADÊ - apenas fundo sólido */}
            <View style={styles.textCarouselContainer}>
              <View style={styles.animatedTextWrapper}>
                <Animated.Text 
                    key={`text-${index}`}
                    style={[styles.typingText, styles.textPosition, styleOld]}
                    numberOfLines={1}
                >
                    {texts[index]}
                </Animated.Text>
                <Animated.Text 
                    key={`text-${nextIndex}`}
                    style={[styles.typingText, styles.textPosition, styleNew]}
                    numberOfLines={1}
                >
                    {texts[nextIndex]}
                </Animated.Text>
              </View>
            </View>
          </View>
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
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  mainContainer: {
    alignItems: 'center',
    width: '100%',
    maxWidth: 400,
  },
  carouselContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  carouselWrapper: {
    width: 220,
    height: 220,
    marginBottom: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePosition: {
    position: 'absolute',
  },
  carouselImage: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  imageGlow: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(255, 126, 95, 0.2)',
    shadowColor: '#FF7E5F',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 10,
  },
  paginationDots: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 20,
  },
  dotContainer: {
    padding: 4,
  },
  activeDotContainer: {
    transform: [{ scale: 1.2 }],
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 3,
  },
  activeDot: {
    backgroundColor: '#FF7E5F',
    shadowColor: '#FF7E5F',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 5,
    elevation: 5,
  },
  inactiveDot: {
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  textContainer: {
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 12,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 25,
    color: '#F0F0F0',
    textAlign: 'center',
    lineHeight: 24,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  textCarouselContainer: {
    // REMOVIDO COMPLETAMENTE O DEGRADÊ - APENAS COR SÓLIDA
    backgroundColor: '#FF7E5F', // Cor sólida laranja
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    minWidth: 250,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  animatedTextWrapper: {
    height: 45,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textPosition: {
    position: 'absolute',
    textAlign: 'center',
  },
  typingText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    letterSpacing: 0.5,
  },
});