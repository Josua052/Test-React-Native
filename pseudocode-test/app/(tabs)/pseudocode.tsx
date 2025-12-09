import React from 'react';
import PseudocodeScreen from '../screens/PseudocodeScreen';
import { useRouter } from 'expo-router';

export default function PseudocodeTab() {
  const router = useRouter();

  return (
    <PseudocodeScreen onBack={() => router.push('/')} />
  );
}
