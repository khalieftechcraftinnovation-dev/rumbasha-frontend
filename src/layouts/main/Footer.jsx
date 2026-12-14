import { Link } from 'react-router-dom'
import styled from 'styled-components'

import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  TikTokIcon,
  YouTubeIcon
} from '@/components/icons'
import { Reveal } from '@/components/motion'
import { anim } from '@/components/ui'
import { FOOTER } from '@/content/common'
import useLocalized from '@/hooks/useLocalized'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

const SOCIALS = [
  { label: 'Instagram', Icon: InstagramIcon },
  { label: 'TikTok', Icon: TikTokIcon },
  { label: 'YouTube', Icon: YouTubeIcon },
  { label: 'Facebook', Icon: FacebookIcon }
]

const Wrap = styled.footer`
  position: relative;
  margin-top: 105px;
  overflow: hidden;
  border-top-left-radius: 40px;
  border-top-right-radius: 40px;
  background: linear-gradient(135deg, #0e1168 0%, #1c2190 55%, #2b2fa8 100%);
  color: #fff;
`

const Glow = styled.div`
  position: absolute;
  border-radius: 9999px;
`

const GlowOrange = styled(Glow)`
  top: -170px;
  left: 72%;
  height: 520px;
  width: 520px;
  background-color: color-mix(in oklab, #f78433 45%, transparent);
  filter: blur(140px);
  ${anim.floatSlow}
`

const GlowBlue = styled(Glow)`
  left: -180px;
  top: 160px;
  height: 560px;
  width: 560px;
  background-color: color-mix(in oklab, #5b63f5 45%, transparent);
  filter: blur(150px);
`

const GlowPurple = styled(Glow)`
  left: 39%;
  top: 260px;
  height: 360px;
  width: 360px;
  background-color: color-mix(in oklab, #8a5cf6 22%, transparent);
  filter: blur(120px);
`

const Inner = styled.div`
  position: relative;
  margin-inline: auto;
  max-width: 1280px;
  padding: 28px 20px 53px;

  ${up.xl} {
    padding-inline: 0;
  }
`

const Panel = styled(Reveal)`
  border-radius: 24px;
  border: 1px solid rgb(255 255 255 / 0.16);
  background: linear-gradient(135deg, rgb(255 255 255 / 0.12), rgb(255 255 255 / 0.04));
  padding: 32px;
  box-shadow: 0 20px 50px rgb(5 7 58 / 0.25);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  ${up.xl} {
    height: 260px;
    padding: 32px 40px;
  }
`

const Grid = styled.div`
  display: grid;
  gap: 40px;

  ${up.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  ${up.xl} {
    grid-template-columns: 380px 190px 190px 200px 1fr;
    gap: 0;
  }
`

const Brand = styled.div`
  img {
    height: auto;
    width: 150px;
  }
  p {
    margin-top: 16px;
    max-width: 300px;
    font-size: 14px;
    line-height: 1.714;
    color: ${({ theme }) => theme.colors.footerLink};
  }
`

const Socials = styled.div`
  margin-top: 18px;
  display: flex;
  gap: 12px;

  a {
    display: grid;
    height: 40px;
    width: 40px;
    place-items: center;
    border-radius: 12px;
    border: 1px solid rgb(255 255 255 / 0.18);
    background-color: rgb(255 255 255 / 0.08);
    ${transition}

    ${hover} {
      &:hover {
        translate: 0 -4px;
        background-color: ${({ theme }) => theme.colors.orange};
      }
    }
  }
  svg {
    height: 18px;
    width: 18px;
  }
`

const Col = styled.div`
  padding-top: 4px;
`

const ColTitle = styled.p`
  font-size: 18px;
  font-weight: 500;
  line-height: 1.4;
  color: #fff;
`

const ColBar = styled.span`
  margin-top: 4px;
  display: block;
  height: 3px;
  width: 24px;
  border-radius: 2px;
  background-color: ${({ theme }) => theme.colors.orange};
`

const LinkList = styled.ul`
  margin-top: 10px;

  & > :not(:last-child) {
    margin-bottom: 10px;
  }

  a {
    font-size: 14px;
    line-height: 1.714;
    color: ${({ theme }) => theme.colors.footerLink};
    ${transition}

    ${hover} {
      &:hover {
        color: #fff;
      }
    }
  }
`

const ContactItem = styled.li`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  line-height: 1.714;
  color: ${({ theme }) => theme.colors.footerLink};

  svg {
    height: 18px;
    width: 18px;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.orange};
  }
`

const Bottom = styled.div`
  margin-top: 55px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-inline: 0;
  font-size: 14px;
  line-height: 1.714;
  color: rgb(255 255 255 / 0.6);

  ${up.sm} {
    flex-direction: row;
    justify-content: space-between;
  }
  ${up.xl} {
    padding-inline: 40px;
  }
`

const BottomRight = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  p {
    font-weight: 500;
  }
`

function FooterLink({ href, children }) {
  if (href.startsWith('/') && !href.includes('#')) return <Link to={href}>{children}</Link>
  if (href.startsWith('/#')) return <Link to={href}>{children}</Link>
  return <a href={href}>{children}</a>
}

export default function Footer() {
  const { l } = useLocalized()
  return (
    <Wrap id="kontak">
      <GlowOrange aria-hidden className="motion-safe-anim" />
      <GlowBlue aria-hidden />
      <GlowPurple aria-hidden />
      <Inner>
        <Panel y={20}>
          <Grid>
            <Brand>
              <img
                src="/images/logo-rumbasha-putih.webp"
                alt="Rumbasha Learning Center"
                width={560}
                height={174}
                loading="lazy"
              />
              <p>{l(FOOTER.tagline)}</p>
              <Socials>
                {SOCIALS.map(({ label, Icon }) => (
                  <a key={label} href="#" aria-label={label}>
                    <Icon />
                  </a>
                ))}
              </Socials>
            </Brand>

            {FOOTER.columns.map((col) => (
              <Col key={col.title.id}>
                <ColTitle>{l(col.title)}</ColTitle>
                <ColBar />
                <LinkList>
                  {col.links.map((link) => (
                    <li key={link.label.id}>
                      <FooterLink href={link.href}>{l(link.label)}</FooterLink>
                    </li>
                  ))}
                </LinkList>
              </Col>
            ))}

            <Col>
              <ColTitle>{l(FOOTER.contactTitle)}</ColTitle>
              <ColBar />
              <LinkList as="ul">
                <ContactItem>
                  <PhoneIcon />
                  <a href={FOOTER.phone.href}>{FOOTER.phone.text}</a>
                </ContactItem>
                <ContactItem>
                  <MailIcon />
                  <a href={FOOTER.email.href}>{FOOTER.email.text}</a>
                </ContactItem>
                <ContactItem>
                  <PinIcon />
                  {l(FOOTER.area)}
                </ContactItem>
              </LinkList>
            </Col>
          </Grid>
        </Panel>

        <Bottom>
          <p>{l(FOOTER.copyright)}</p>
          <BottomRight>
            <p>{l(FOOTER.bottomNote)}</p>
          </BottomRight>
        </Bottom>
      </Inner>
    </Wrap>
  )
}
