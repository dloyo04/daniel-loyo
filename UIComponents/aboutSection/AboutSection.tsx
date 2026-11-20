import { Bio } from '@/features/portfolio/domain/portfolio.types';
import { Text } from '@chakra-ui/react';
import { MotionVStack, SectionHeader } from '../shared';

interface AboutSectionProps {
  bio: Bio;
}

export const AboutSection = ({ bio }: AboutSectionProps) => {
  return (
    <MotionVStack as="section" align="stretch" gap={4}>
      <SectionHeader number={1} label={bio.heading} />
      {bio.paragraphs.map((paragraph, index) => (
        <Text key={index} textStyle={"body"}>
          {paragraph}
        </Text>
      ))}
    </MotionVStack>
  );
};