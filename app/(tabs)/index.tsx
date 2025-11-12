import { Link } from "expo-router";
import React, { useEffect, useRef } from "react";
import { Animated } from "react-native";
import { Brand, Container, CTAWrapper, PrimaryButton, PrimaryText, Quote, SecondaryButton, SecondaryText } from "./Styles";

// const Colors = {
//   bg: '#000000',
//   text: '#FFFFFF',
//   gold: '#FFD700',
//   goldDim: '#C9A100',
// }


// FRASE MOTIVACIONAIS 
const QUOTES = [
  '“A força não vem do corpo, mas da vontade.”',
  '“Disciplina é fazer o que precisa ser feito, mesmo sem vontades.”',
  '“O sucesso é a soma de pequenos esforços repetidos dia após dia.”',
  '“Hoje 1% melhor. Amanhã também.”',
]

// GERA UMA QUOTE POR DIA 
function getDailyQuote() {
  const d = new Date()
  const idx = (d.getMonth() * 31 + d.getDate()) % QUOTES.length
  return QUOTES[idx]
}

export default function Home() {
const fade = useRef(new Animated.Value(0)).current
const slide = useRef(new Animated.Value(100)).current

  useEffect(() => {
    Animated.parallel([
      
      Animated.timing(fade, { 
        toValue: 1,
        duration: 800, 
        useNativeDriver: true 
      }),
      
      
      Animated.timing(slide, { 
        toValue: 0, 
        duration: 800, 
        useNativeDriver: true
       }),
    ]).start();
  }, [fade, slide])

  return (
    <Container>
      <Animated.View style={{ 
        opacity: fade, 
        transform: [{ translateY: slide }]
        }}>
      <Quote>{getDailyQuote()}</Quote>
      </Animated.View>

      <Brand>AthletIQ</Brand>

      <CTAWrapper>
        <Link href='/(tabs)' asChild>  // futuro link para onboarding
        <PrimaryButton>
          <PrimaryText>Começar</PrimaryText>
        </PrimaryButton>
        </Link>

        <Link href="/(tabs)" asChild>
        <SecondaryButton>
          <SecondaryText>Pular</SecondaryText>
        </SecondaryButton>
        </Link>
      </CTAWrapper>
    </Container>
  )





}