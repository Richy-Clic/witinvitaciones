import { type ReactNode } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import {
  Box,
  Container,
  Heading,
  Link as ChakraLink,
  Text,
  VStack,
} from '@chakra-ui/react'
import { siteConfig } from '../../data/siteConfig'
import { Footer } from './Footer'

interface LegalPageLayoutProps {
  title: string
  lastUpdated: string
  children: ReactNode
}

export function LegalPageLayout({ title, lastUpdated, children }: LegalPageLayoutProps) {
  return (
    <Box minH="100vh" bg="cream.100">
      <Box as="header" bg="white" borderBottom="1px solid" borderColor="brand.100" py={4}>
        <Container maxW="4xl">
          <ChakraLink
            as={RouterLink}
            to="/"
            _hover={{ textDecoration: 'none' }}
            display="inline-flex"
            alignItems="center"
            gap={2}
          >
            <Box
              w={8}
              h={8}
              borderRadius="md"
              bg="brand.700"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <Text color="gold.300" fontWeight="700" fontFamily="heading">
                W
              </Text>
            </Box>
            <Text fontFamily="heading" fontWeight="700" fontSize="lg" color="brand.900">
              {siteConfig.name}
            </Text>
          </ChakraLink>
        </Container>
      </Box>

      <Container as="main" maxW="4xl" py={{ base: 10, md: 16 }}>
        <VStack align="stretch" spacing={8}>
          <VStack align="flex-start" spacing={2}>
            <Heading as="h1" size="2xl" color="brand.900" fontFamily="heading">
              {title}
            </Heading>
            <Text fontSize="sm" color="brand.500">
              Última actualización: {lastUpdated}
            </Text>
          </VStack>

          <Box
            bg="white"
            borderRadius="2xl"
            border="1px solid"
            borderColor="brand.100"
            p={{ base: 6, md: 10 }}
            boxShadow="sm"
            sx={{
              '& h2': {
                fontFamily: 'heading',
                fontSize: 'xl',
                fontWeight: 700,
                color: 'var(--chakra-colors-brand-900)',
                mt: 8,
                mb: 3,
              },
              '& h2:first-of-type': { mt: 0 },
              '& p, & li': {
                color: 'var(--chakra-colors-brand-700)',
                lineHeight: 1.8,
                fontSize: 'md',
              },
              '& p': { mb: 4 },
              '& ul': { pl: 6, mb: 4 },
              '& li': { mb: 2 },
              '& a': {
                color: 'var(--chakra-colors-gold-600)',
                textDecoration: 'underline',
              },
            }}
          >
            {children}
          </Box>
        </VStack>
      </Container>

      <Footer />
    </Box>
  )
}
