import React from 'react'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

const Footer = (props) => {
  return (
    <>
      <div className="footer-container1">
        <footer className="footer-thq-footer-root-elm footer-root">
          <div className="footer-thq-footer-top-grid-elm1 footer-top-grid">
            <div className="footer-thq-footer-brand-column-elm1 footer-brand-column">
              <a href="index.html">
                <div className="footer-logo-link">
                  <div className="footer-logo-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24">
                      <g
                        fill="none"
                        color="currentColor"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4.222 21.995v-3.55c0-1.271-.333-1.932-.987-3.037A8.888 8.888 0 0 1 10.889 2a8.89 8.89 0 0 1 8.889 8.887c0 .58 0 .87.024 1.032c.058.388.24.722.417 1.068L22 16.441l-1.4.7c-.405.202-.608.303-.749.49s-.181.399-.26.82l-.008.042c-.183.968-.384 2.036-.95 2.71c-.2.237-.448.43-.727.567c-.461.225-1.028.225-2.162.225c-.525 0-1.051.012-1.576 0c-1.243-.031-2.168-1.077-2.168-2.29"></path>
                        <path d="M14.388 10.532c-.426 0-.815-.162-1.11-.427m1.11.426c0 1.146-.664 2.235-1.942 2.235S10.504 13.854 10.504 15m3.884-4.469c2.15 0 2.15-3.35 0-3.35q-.294.001-.557.095c.105-2.498-3.496-3.176-4.312-.836m.985 1.857c0-.774-.39-1.456-.985-1.857m0 0c-1.852-1.25-4.32.993-3.146 2.993c-1.97.295-1.76 3.333.247 3.333a1.66 1.66 0 0 0 1.362-.712"></path>
                      </g>
                    </svg>
                  </div>
                  <span className="footer-thq-footer-brand-name-elm1 footer-brand-name">
                    TReNDS Lab
                  </span>
                </div>
              </a>
              <p className="footer-thq-footer-brand-description-elm1 footer-brand-description section-content">
                <span className="footer-text10">
                  Research Focus: Neuroimaging in Pregnancy |  Perinatal
                  Psychiatry | Menopause | Sex Differences
                </span>
                <br className="footer-text11"></br>
                <br></br>
                <span>
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
                Advancing the science of neurological health with a specialized
                focus on brain changes and women&apos;s health across the
                lifespan.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
            <div className="footer-nav-column">
              <h2 className="footer-thq-footer-column-title-elm1 section-subtitle footer-column-title">
                Quick Links
              </h2>
              <ul className="footer-link-list">
                <li className="footer-link-item">
                  <a href="index.html">
                    <div className="footer-link">
                      <span>Home</span>
                    </div>
                  </a>
                </li>
                <li className="footer-link-item">
                  <a href="#">
                    <div className="footer-link">
                      <span>Our Team</span>
                    </div>
                  </a>
                </li>
                <li className="footer-link-item">
                  <a href="#">
                    <div className="footer-link">
                      <span>Research Publications</span>
                    </div>
                  </a>
                </li>
                <li className="footer-link-item">
                  <a href="#">
                    <div className="footer-link">
                      <span>Latest News</span>
                    </div>
                  </a>
                </li>
                <li className="footer-link-item">
                  <a href="#">
                    <div className="footer-link">
                      <span>Lab Photos</span>
                    </div>
                  </a>
                </li>
                <li className="footer-link-item">
                  <a href="#">
                    <div className="footer-link">
                      <span>Participate</span>
                    </div>
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-thq-footer-contact-column-elm1 footer-contact-column">
              <h2 className="footer-thq-footer-column-title-elm2 section-subtitle footer-column-title">
                Contact Us
              </h2>
              <div className="footer-contact-info">
                <div className="footer-thq-footer-contact-item-elm1 footer-contact-item">
                  <div className="footer-contact-icon">
                    <svg
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M6 18h8M3 22h18m-7 0a7 7 0 1 0 0-14h-1m-4 6h2m-2-2a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Zm3-6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </div>
                  <div className="footer-container2">
                    <span className="footer-contact-text section-content">
                      <span>Richards Research Lab, 5th Floor</span>
                      <br></br>
                      <span>3700 Hamilton Walk</span>
                      <br></br>
                      <span>Philadelphia, PA 19104</span>
                      <br></br>
                      University Research Complex, Lab 402, Medical Center Plaza
                    </span>
                    <span className="footer-contact-text section-content">
                      <span className="footer-text26">
                        trends-lab@pennmedicine.upenn.edu
                      </span>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </span>
                    </span>
                  </div>
                </div>
                <div className="footer-contact-item">
                  <div className="footer-contact-icon">
                    <svg
                      fill="none"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="4" rx="2" width="20" height="16"></rect>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                    </svg>
                  </div>
                  <span className="footer-contact-text section-content">
                    sheila.shanmugan@pennmedicine.upenn.edu
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-thq-footer-container-elm footer-container">
            <div className="footer-thq-footer-top-grid-elm2 footer-top-grid">
              <div className="footer-thq-footer-brand-column-elm2 footer-brand-column">
                <a href="index.html">
                  <div className="footer-logo-link">
                    <div className="footer-logo-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24">
                        <g
                          fill="none"
                          color="currentColor"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4.222 21.995v-3.55c0-1.271-.333-1.932-.987-3.037A8.888 8.888 0 0 1 10.889 2a8.89 8.89 0 0 1 8.889 8.887c0 .58 0 .87.024 1.032c.058.388.24.722.417 1.068L22 16.441l-1.4.7c-.405.202-.608.303-.749.49s-.181.399-.26.82l-.008.042c-.183.968-.384 2.036-.95 2.71c-.2.237-.448.43-.727.567c-.461.225-1.028.225-2.162.225c-.525 0-1.051.012-1.576 0c-1.243-.031-2.168-1.077-2.168-2.29"></path>
                          <path d="M14.388 10.532c-.426 0-.815-.162-1.11-.427m1.11.426c0 1.146-.664 2.235-1.942 2.235S10.504 13.854 10.504 15m3.884-4.469c2.15 0 2.15-3.35 0-3.35q-.294.001-.557.095c.105-2.498-3.496-3.176-4.312-.836m.985 1.857c0-.774-.39-1.456-.985-1.857m0 0c-1.852-1.25-4.32.993-3.146 2.993c-1.97.295-1.76 3.333.247 3.333a1.66 1.66 0 0 0 1.362-.712"></path>
                        </g>
                      </svg>
                    </div>
                    <span className="footer-thq-footer-brand-name-elm2 footer-brand-name">
                      TReNDS Lab
                    </span>
                  </div>
                </a>
                <p className="footer-thq-footer-brand-description-elm2 footer-brand-description section-content">
                  <span className="footer-text28">
                    Research Focus: Neuroimaging in Pregnancy |  Perinatal
                    Psychiatry | Menopause | Sex Differences
                  </span>
                  <br className="footer-text29"></br>
                  <br></br>
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                  Advancing the science of neurological health with a
                  specialized focus on brain changes and women&apos;s health
                  across the lifespan.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
              <div className="footer-nav-column">
                <h2 className="footer-thq-footer-column-title-elm3 section-subtitle footer-column-title">
                  Quick Links
                </h2>
                <ul className="footer-link-list">
                  <li className="footer-link-item">
                    <a href="index.html">
                      <div className="footer-link">
                        <span>Home</span>
                      </div>
                    </a>
                  </li>
                  <li className="footer-link-item">
                    <a href="#">
                      <div className="footer-link">
                        <span>Our Team</span>
                      </div>
                    </a>
                  </li>
                  <li className="footer-link-item">
                    <a href="#">
                      <div className="footer-link">
                        <span>Research Publications</span>
                      </div>
                    </a>
                  </li>
                  <li className="footer-link-item">
                    <a href="#">
                      <div className="footer-link">
                        <span>Latest News</span>
                      </div>
                    </a>
                  </li>
                  <li className="footer-link-item">
                    <a href="#">
                      <div className="footer-link">
                        <span>Lab Photos</span>
                      </div>
                    </a>
                  </li>
                  <li className="footer-link-item">
                    <a href="#">
                      <div className="footer-link">
                        <span>Participate</span>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
              <div className="footer-thq-footer-contact-column-elm2 footer-contact-column">
                <h2 className="footer-thq-footer-column-title-elm4 section-subtitle footer-column-title">
                  Contact Us
                </h2>
                <div className="footer-contact-info">
                  <div className="footer-thq-footer-contact-item-elm3 footer-contact-item">
                    <div className="footer-contact-icon">
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M6 18h8M3 22h18m-7 0a7 7 0 1 0 0-14h-1m-4 6h2m-2-2a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Zm3-6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </div>
                    <div className="footer-container3">
                      <span className="footer-contact-text section-content">
                        <span>Richards Research Lab, 5th Floor</span>
                        <br></br>
                        <span>3700 Hamilton Walk</span>
                        <br></br>
                        <span>Philadelphia, PA 19104</span>
                        <br></br>
                        University Research Complex, Lab 402, Medical Center
                        Plaza
                      </span>
                      <span className="footer-contact-text section-content">
                        <span className="footer-text44">
                          trends-lab@pennmedicine.upenn.edu
                        </span>
                        <span>
                          <span
                            dangerouslySetInnerHTML={{
                              __html: ' ',
                            }}
                          />
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className="footer-contact-item">
                    <div className="footer-contact-icon">
                      <svg
                        fill="none"
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="2" y="4" rx="2" width="20" height="16"></rect>
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                      </svg>
                    </div>
                    <span className="footer-contact-text section-content">
                      sheila.shanmugan@pennmedicine.upenn.edu
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
        <div className="footer-container4">
          <div className="footer-container5">
            <Script
              html={`<script defer data-name="footer-interactions">
(function(){
  // Simple interaction for social icons to provide feedback
  const socialIcons = document.querySelectorAll('.footer-social-icon');
  socialIcons.forEach(icon => {
    icon.addEventListener('mouseenter', () => {
      icon.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    });
  });

  // Smooth appearance for footer links
  const footerLinks = document.querySelectorAll('.footer-link');
  footerLinks.forEach((link, index) => {
    link.style.transitionDelay = \`\${index * 50}ms\`;
  });
})()
</script>`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .footer-container1 {
            display: contents;
          }
          .footer-thq-footer-root-elm {
            width: 1704px;
            height: 396px;
          }
          .footer-thq-footer-top-grid-elm1 {
            width: 100%;
          }
          .footer-thq-footer-brand-column-elm1 {
            width: 539px;
            height: 222px;
          }
          .footer-thq-footer-brand-name-elm1 {
            font-size: 32px;
          }
          .footer-thq-footer-brand-description-elm1 {
            width: 364px;
            height: 73px;
            text-align: left;
          }
          .footer-text10 {
            font-size: 18px;
            text-align: left;
          }
          .footer-text11 {
            font-size: 18px;
            text-align: left;
          }
          .footer-thq-footer-column-title-elm1 {
            font-size: 24px;
          }
          .footer-thq-footer-contact-column-elm1 {
            width: 147px;
            height: 262px;
          }
          .footer-thq-footer-column-title-elm2 {
            font-size: 24px;
          }
          .footer-thq-footer-contact-item-elm1 {
            width: 329px;
            height: 96px;
          }
          .footer-container2 {
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            flex-direction: column;
          }
          .footer-text26 {
            text-align: left;
          }
          .footer-thq-footer-container-elm {
            width: 1187px;
          }
          .footer-thq-footer-top-grid-elm2 {
            width: 100%;
          }
          .footer-thq-footer-brand-column-elm2 {
            width: 539px;
            height: 222px;
          }
          .footer-thq-footer-brand-name-elm2 {
            font-size: 32px;
          }
          .footer-thq-footer-brand-description-elm2 {
            width: 364px;
            height: 73px;
            text-align: left;
          }
          .footer-text28 {
            font-size: 18px;
            text-align: left;
          }
          .footer-text29 {
            font-size: 18px;
            text-align: left;
          }
          .footer-thq-footer-column-title-elm3 {
            font-size: 24px;
          }
          .footer-thq-footer-contact-column-elm2 {
            width: 147px;
            height: 262px;
          }
          .footer-thq-footer-column-title-elm4 {
            font-size: 24px;
          }
          .footer-thq-footer-contact-item-elm3 {
            width: 329px;
            height: 96px;
          }
          .footer-container3 {
            flex: 0 0 auto;
            width: auto;
            height: auto;
            display: flex;
            flex-direction: column;
          }
          .footer-text44 {
            text-align: left;
          }
          .footer-container4 {
            display: none;
          }
          .footer-container5 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default Footer
