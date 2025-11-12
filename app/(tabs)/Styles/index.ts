import styled from "styled-components/native"

export const Container = styled.View`
  flex: 1;
  background-color: #000000;
  align-items: center;
  justify-content: center;
  padding: 0 24px;
`

export const Quote = styled.Text`
color: #ffd700;
font-size: 20px;
font-weight: 600;
line-height: 28px;
text-align: center;
`

export const Brand = styled.Text`
color: #fff;
margin-top: 16px;
font-size: 16px;
letter-spacing: 1px;
`

export const CTAWrapper = styled.View`
margin-top: 32px;
width: 100%;
gap: 12px;
`

export const PrimaryButton = styled.TouchableOpacity`
  background-color: #ffd700;
  padding: 14px 0;
  border-radius: 12px;
  align-items: center;
  `

export const PrimaryText = styled.Text`
  color: #000;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.5px;
  `

export const SecondaryButton = styled.TouchableOpacity`
  border-width: 1px;
  border-color: #ffd700;
  padding: 12px 0;
  border-radius: 12px;
  align-items: center;
  `

export const SecondaryText = styled.Text`
colorr: #ffd700;
font-size: 14px;
font-weight: 600;
letter-spacing: 0.5px;
`

