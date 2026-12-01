import { ChakraProvider } from '@chakra-ui/react'
import { system } from '../theme'
import { render } from '@testing-library/react'
import { ReactElement } from 'react'
import { MemoryRouter } from 'react-router'

/** Renders the element inside the providers every component expects. */
export function renderWithProviders(element: ReactElement) {
  return render(
    <ChakraProvider value={system}>
      <MemoryRouter>{element}</MemoryRouter>
    </ChakraProvider>
  )
}
