import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Features19 = (props) => {
  return (
    <>
      <div className="features19-thq-layout349-elm thq-section-padding">
        <div className="features19-thq-max-width-elm thq-section-max-width">
          <div className="features19-thq-image-container-elm">
            <img
              alt={props.imageAlt1}
              src={props.imageSrc1}
              className="features19-image"
            />
          </div>
          <div className="features19-thq-content-elm1">
            <div className="features19-thq-section-title-elm">
              <div className="features19-thq-content-elm2">
                <h2 className="thq-heading-2">
                  {props.feature1Title ?? (
                    <Fragment>
                      <span className="features19-text2">
                        Discover the Key Feature #1
                      </span>
                    </Fragment>
                  )}
                </h2>
                <p className="thq-body-large">
                  {props.feature1Description ?? (
                    <Fragment>
                      <span className="features19-text1">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Suspendisse varius enim in eros elementum tristique.
                        Duis cursus, mi quis viverra ornare, eros dolor interdum
                        nulla, ut commodo diam libero vitae erat. Suspendisse
                        varius enim in eros elementum tristique. Duis cursus, mi
                        quis viverra ornare, eros dolor interdum nulla.
                      </span>
                    </Fragment>
                  )}
                </p>
              </div>
              <div className="features19-thq-actions-elm"></div>
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .features19-thq-layout349-elm {
            display: flex;
            overflow: hidden;
            position: relative;
            align-items: center;
            flex-direction: column;
          }
          .features19-thq-max-width-elm {
            gap: var(--dl-layout-space-fiveunits);
            height: 724px;
            display: flex;
            align-items: center;
          }
          .features19-thq-image-container-elm {
            flex: 1;
            height: 554px;
            display: flex;
            position: relative;
            align-items: center;
            justify-content: center;
          }
          .features19-image {
            width: 427px;
            height: 678px;
            object-fit: cover;
          }
          .features19-thq-content-elm1 {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .features19-thq-section-title-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .features19-thq-content-elm2 {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .features19-thq-actions-elm {
            gap: var(--dl-layout-space-unit);
            display: flex;
          }
          .features19-text1 {
            display: inline-block;
          }
          .features19-text2 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .features19-thq-max-width-elm {
              gap: var(--dl-layout-space-twounits);
              flex-direction: column;
            }
          }
          @media (max-width: 479px) {
            .features19-thq-actions-elm {
              width: 100%;
              flex-direction: column;
            }
          }
        `}
      </style>
    </>
  )
}

Features19.defaultProps = {
  imageSrc1: '/pnas.2110416119fig04-1-500w.jpg',
  feature1Description: undefined,
  imageAlt1: 'image',
  feature1Title: undefined,
}

Features19.propTypes = {
  imageSrc1: PropTypes.string,
  feature1Description: PropTypes.element,
  imageAlt1: PropTypes.string,
  feature1Title: PropTypes.element,
}

export default Features19
