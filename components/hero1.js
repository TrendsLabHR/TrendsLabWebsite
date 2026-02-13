import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Hero1 = (props) => {
  return (
    <>
      <div className="thq-section-padding">
        <div className="hero1-thq-max-width-elm thq-section-max-width">
          <div className="thq-flex-row hero1-thq-container-elm">
            <div className="hero1-thq-column-elm">
              <div className="hero1-thq-content-elm">
                <h1 className="thq-heading-1 hero1-thq-heading1-elm">
                  {props.heading1 ?? (
                    <Fragment>
                      <span className="hero1-text1">
                        Engaging hero headline for your website
                      </span>
                    </Fragment>
                  )}
                </h1>
                <p className="thq-body-large hero1-thq-content1-elm">
                  {props.content1 ?? (
                    <Fragment>
                      <span className="hero1-text2">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Suspendisse varius enim in eros elementum tristique.
                        Duis cursus, mi quis viverra ornare, eros dolor interdum
                        nulla, ut commodo diam libero vitae erat.
                      </span>
                    </Fragment>
                  )}
                </p>
              </div>
              <div className="hero1-thq-actions-elm"></div>
            </div>
            <div className="hero1-container">
              <img
                alt={props.imageAlt1}
                src={props.imageSrc1}
                className="hero1-image"
              />
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .hero1-thq-max-width-elm {
            display: flex;
            align-items: center;
            flex-direction: column;
            justify-content: center;
          }
          .hero1-thq-column-elm {
            gap: 24px;
            flex: 1;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .hero1-thq-content-elm {
            gap: 24px;
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .hero1-thq-actions-elm {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .hero1-container {
            flex: 1;
            height: 598px;
            display: flex;
            position: relative;
            align-items: center;
            padding-top: var(--dl-layout-space-unit);
            justify-content: center;
          }
          .hero1-image {
            width: 644px;
            object-fit: cover;
          }
          .hero1-text1 {
            display: inline-block;
          }
          .hero1-text2 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .hero1-thq-container-elm {
              flex-direction: column;
            }
            .hero1-container {
              width: 100%;
              padding-top: 56.25%;
            }
          }
          @media (max-width: 767px) {
            .hero1-thq-heading1-elm {
              text-align: center;
            }
            .hero1-thq-content1-elm {
              text-align: center;
            }
            .hero1-thq-actions-elm {
              width: 100%;
              justify-content: center;
            }
          }
          @media (max-width: 479px) {
            .hero1-thq-actions-elm {
              flex-direction: column;
            }
          }
        `}
      </style>
    </>
  )
}

Hero1.defaultProps = {
  imageAlt1: 'image',
  heading1: undefined,
  imageSrc1: '/npp201764f3-600h.jpg',
  content1: undefined,
}

Hero1.propTypes = {
  imageAlt1: PropTypes.string,
  heading1: PropTypes.element,
  imageSrc1: PropTypes.string,
  content1: PropTypes.element,
}

export default Hero1
