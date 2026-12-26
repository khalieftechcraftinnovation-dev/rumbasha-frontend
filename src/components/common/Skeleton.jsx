import styled, { keyframes } from 'styled-components'

const fadeIn = keyframes`
  to { opacity: 1; }
`

/** Pembungkus skeleton: diumumkan sekali ke pembaca layar, muncul setelah jeda singkat. */
const Box = styled.div`
  opacity: 0;
  animation: ${fadeIn} 0.2s ease 0.2s forwards;
`

export const SkeletonBox = ({ label, children }) => (
  <Box role="status" aria-label={label}>
    {children}
  </Box>
)

/** Satu balok abu-abu berdenyut. `pulse` didefinisikan di GlobalStyle. */
export const Bone = styled.span.attrs({ 'aria-hidden': true })`
  display: block;
  flex-shrink: 0;
  width: ${({ $w = '100%' }) => $w};
  height: ${({ $h = '12px' }) => $h};
  border-radius: ${({ $r = '8px' }) => $r};
  background-color: ${({ theme }) => theme.colors.border2};
  animation: pulse 1.5s ease-in-out infinite;
`
