import React from 'react';
import MainQuestionsScreen from '../screens/MainQuestionsScreen.js';
import { useRouter } from 'expo-router';

export default function UtamaTab() {
  const router = useRouter();

  return (
    <MainQuestionsScreen onBack={() => router.push('/')} />
  );
}
