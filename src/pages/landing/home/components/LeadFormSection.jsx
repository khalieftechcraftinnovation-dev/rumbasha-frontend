import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'

import { BoltDecor, PyramidDecor, RingDecor } from '@/components/icons'
import ColorIcon from '@/components/icons/ColorIcon'
import { EASE, Motion, RevealGroup, RevealItem, useParallax } from '@/components/motion'
import { JENJANG_CARDS, PROMO } from '@/content/home'
import useLocalized from '@/hooks/useLocalized'
import { leadService } from '@/services'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

/* ---------- Countdown sampai tengah malam (sama seperti aslinya) ---------- */
function useMidnightCountdown() {
  const [secs, setSecs] = useState(null)
  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const end = new Date(now)
      end.setHours(24, 0, 0, 0)
      setSecs(Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000)))
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  if (secs === null) return ['11', '08', '12']
  const p = (n) => String(n).padStart(2, '0')
  return [p(Math.floor(secs / 3600)), p(Math.floor((secs % 3600) / 60)), p(secs % 60)]
}

const DigitBox = styled.span`
  position: relative;
  display: grid;
  height: 23px;
  min-width: 23px;
  place-items: center;
  overflow: hidden;
  border-radius: 4px;
  background-color: rgb(255 255 255 / 0.3);
  padding-inline: 2px;
  font-size: 16px;
  line-height: 1.5;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
`

function Digit({ value }) {
  return (
    <DigitBox>
      <Motion
        key={value}
        tag="span"
        initial={{ y: -14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        {value}
      </Motion>
    </DigitBox>
  )
}

const Card = styled(Motion)`
  position: relative;
  margin-inline: auto;
  width: 100%;
  max-width: 831px;
  scroll-margin-top: 128px;
  padding-top: 32px;
`

const Pill = styled.div`
  position: absolute;
  left: 50%;
  top: 0;
  z-index: 20;
  display: flex;
  translate: -50% 0;
  align-items: center;
`

const Bolt = styled(BoltDecor)`
  position: relative;
  z-index: 10;
  margin-right: -12px;
  height: 59px;
  width: 39px;
  animation: float 3s ease-in-out infinite;
`

const PillBody = styled.div`
  display: flex;
  height: 37px;
  align-items: center;
  gap: 12px;
  white-space: nowrap;
  border-radius: 24px;
  background: linear-gradient(90deg, #e23f2a, #4349d7);
  padding-left: 20px;
  padding-right: 28px;
  color: #fff;
  box-shadow: 0 8px 20px rgb(67 73 215 / 0.25);

  & > span:first-child {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 500;

    ${up.sm} {
      font-size: 16px;
      line-height: 1.5;
    }
  }
`

const Digits = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
`

const Box = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 15px;
  background-color: #fff;
  padding: 40px 24px 32px;
  box-shadow: 0 20px 50px rgb(14 17 104 / 0.18);

  ${up.md} {
    height: 193px;
    padding-bottom: 0;
  }
`

const Deco = styled.div`
  pointer-events: none;
  position: absolute;
  inset: 0;
`

const Wash = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgb(247 132 51 / 0.3), rgb(176 177 242 / 0) 70%);
`

const Pyramid = styled(PyramidDecor)`
  position: absolute;
  top: -24px;
  right: 24px;
  width: 146px;
  rotate: 122deg;
  opacity: 0.12;
`

const PeachBlur = styled.div`
  position: absolute;
  bottom: -96px;
  left: -24px;
  height: 158px;
  width: 158px;
  border-radius: 9999px;
  background-color: ${({ theme }) => theme.colors.peach};
  filter: blur(80px);
`

const Ring = styled(RingDecor)`
  position: absolute;
  bottom: -40px;
  left: 300px;
  width: 208px;
  rotate: 6deg;
  opacity: 0.2;
`

const Lead = styled.p`
  font-size: 18px;
  line-height: 1.4;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.indigo700};

  ${up.sm} {
    font-size: 20px;
  }
`

const Offer = styled.p`
  margin-top: 8px;
  max-width: 441px;
  font-size: 28px;
  font-weight: 700;
  line-height: 1.3125;
  color: ${({ theme }) => theme.colors.promoRed};

  ${up.sm} {
    font-size: 32px;
  }
`

const Form = styled.form`
  margin-top: 24px;
  display: flex;
  height: 51px;
  align-items: center;
  gap: 8px;
  border-radius: 12px;
  background-color: #fff;
  padding-left: 17px;
  padding-right: 8px;
  box-shadow: 0 4px 12px rgb(0 0 0 / 0.1);

  ${up.md} {
    position: absolute;
    bottom: 0;
    right: 3px;
    margin-top: 0;
    width: 369px;
  }
`

const PhoneInput = styled.input`
  min-width: 0;
  flex: 1;
  background-color: transparent;
  font-size: 20px;
  line-height: 1.4;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.navy};
  outline: none;

  &::placeholder {
    color: #979797;
  }

  ${up.sm} {
    font-size: 24px;
    line-height: ${2 / 1.5};
  }
`

const Submit = styled.button`
  height: 35px;
  flex-shrink: 0;
  border-radius: 8px;
  background-color: #f58432;
  padding-inline: 10px;
  font-size: 16px;
  line-height: 1.5;
  font-weight: 600;
  color: #fff;
  box-shadow: 0 4px 12px rgb(0 0 0 / 0.1);
  ${transition}

  ${hover} {
    &:hover {
      background-color: ${({ theme }) => theme.colors.orange600};
    }
  }
`

const Thanks = styled(Motion)`
  flex: 1;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.whatsapp};
`

function PromoCard() {
  const { l } = useLocalized()
  const [h, m, s] = useMidnightCountdown()
  const [phone, setPhone] = useState('')
  const [done, setDone] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    if (phone.replace(/\D/g, '').length < 9) return
    setDone(true)
    leadService.submit({ phone, source: 'promo-home' }).catch(() => {})
  }

  return (
    <Card
      id="daftar"
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <Pill>
        <Bolt uid="promo-bolt" className="motion-safe-anim" />
        <PillBody>
          <span>{l(PROMO.endsIn)}</span>
          <Digits>
            <Digit value={h} />:<Digit value={m} />:<Digit value={s} />
          </Digits>
        </PillBody>
      </Pill>
      <Box>
        <Deco aria-hidden>
          <Wash />
          <Pyramid uid="promo-pyramid" />
          <PeachBlur />
          <Ring uid="promo-ring" />
        </Deco>
        <div style={{ position: 'relative' }}>
          <div>
            <Lead>{l(PROMO.lead)}</Lead>
            <Offer>{l(PROMO.offer)}</Offer>
          </div>
          <Form onSubmit={onSubmit}>
            {done ? (
              <Thanks tag="p" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {l(PROMO.thanks)}
              </Thanks>
            ) : (
              <>
                <label htmlFor="promo-phone" className="sr-only">
                  {l(PROMO.phoneLabel)}
                </label>
                <PhoneInput
                  id="promo-phone"
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={PROMO.placeholder}
                />
                <Submit type="submit">{l(PROMO.submit)}</Submit>
              </>
            )}
          </Form>
        </div>
      </Box>
    </Card>
  )
}

/* ---------- Section ---------- */

const Section = styled.section`
  position: relative;
  z-index: 10;
  margin-top: -41px;
  display: flow-root;
`

const PromoWrap = styled.div`
  position: relative;
  z-index: 20;
  margin-bottom: -125px;
  padding-inline: 20px;

  ${up.lg} {
    margin-top: -100px;
  }
`

const Navy = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 32px;
  background-color: ${({ theme }) => theme.colors.navy};
`

const BgMove = styled.div`
  position: absolute;
  inset: -10% -8%;

  img {
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    object-fit: cover;
  }
`

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background-color: rgb(14 17 104 / 0.78);
`

const Cards = styled(RevealGroup)`
  position: relative;
  margin-inline: auto;
  display: grid;
  max-width: 1240px;
  gap: 56px;
  padding: 180px 20px 110px;

  ${up.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 80px;
  }
  ${up.lg} {
    padding-top: 256px;
  }
`

const Item = styled(RevealItem)`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: #fff;
`

const IconCircle = styled(Motion)`
  display: grid;
  height: 80px;
  width: 80px;
  place-items: center;
  border-radius: 9999px;
  background-color: #fff;
  box-shadow: ${({ theme }) => theme.shadows.badge};
`

const ItemTitle = styled.h3`
  margin-top: 30px;
  max-width: 360px;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.36;
  letter-spacing: 0.03em;
`

const ItemCta = styled.a`
  margin-top: 36px;
  display: inline-flex;
  height: 48px;
  align-items: center;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.orange};
  padding-inline: 24px;
  padding-top: 1px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1.4px;
  ${transition}

  ${hover} {
    &:hover {
      translate: 0 -2px;
      background-color: ${({ theme }) => theme.colors.orangeHover};
    }
  }
`

export default function LeadFormSection() {
  const { l } = useLocalized()
  const ref = useRef(null)
  const bgRef = useParallax(ref, { offset: ['start end', 'end start'], from: -8, to: 8, unit: '%' })

  return (
    <Section ref={ref}>
      <PromoWrap>
        <PromoCard />
      </PromoWrap>
      <Navy id="program-jenjang">
        <BgMove ref={bgRef}>
          <img src="/images/kelas-kosong.webp" alt="" />
        </BgMove>
        <Overlay />
        <Cards>
          {JENJANG_CARDS.map((c) => (
            <Item key={c.title.id}>
              <IconCircle
                whileHover={{ scale: 1.08, rotate: -4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                <ColorIcon name={c.icon} tile={false} size={48} />
              </IconCircle>
              <div style={{ flex: 1 }}>
                <ItemTitle>{l(c.title)}</ItemTitle>
              </div>
              <ItemCta href="#program">{l(c.cta)}</ItemCta>
            </Item>
          ))}
        </Cards>
      </Navy>
    </Section>
  )
}
