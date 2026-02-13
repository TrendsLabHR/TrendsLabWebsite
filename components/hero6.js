import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Hero6 = (props) => {
  return (
    <>
      <div className="hero6-thq-header19-elm thq-section-padding">
        <div className="hero6-container">
          <div className="hero6-thq-image-frame-inner-elm image-frame-inner">
            <div className="image-frame-border"></div>
            <img
              alt={props.imageAlt4}
              src={props.imageSrc4}
              className="hero6-image"
            />
          </div>
        </div>
        <div className="hero6-thq-max-width-elm thq-section-max-width thq-flex-row">
          <div className="hero6-thq-column-elm">
            <h1 className="thq-heading-1 hero6-thq-text-elm1">
              {props.heading1 ?? (
                <Fragment>
                  <span className="hero6-text5">
                    <span>Perinatal Psychiatry</span>
                    <br></br>
                  </span>
                </Fragment>
              )}
            </h1>
            <div className="hero6-thq-content-elm">
              <p className="hero6-thq-text-elm2 thq-body-large">
                {props.content1 ?? (
                  <Fragment>
                    <span className="hero6-text1">
                      <span>
                        Mental health conditions are a leading cause of
                        pregnancy-related deaths. Our work takes two
                        complementary approaches to studying mechanisms
                        underlying risk for psychiatric symptoms during
                        pregnancy and the postpartum: 1) we combine the power of
                        computational data science techniques with the massive
                        data resource of the electronic health record and 2) we
                        conduct prospective, longitudinal cohort studies with
                        deeply characterized samples.
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </span>
                      <br></br>
                      <br></br>
                    </span>
                  </Fragment>
                )}
              </p>
              <div className="hero6-thq-actions-elm"></div>
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .hero6-thq-header19-elm {
            height: 717px;
            align-items: flex-start;
            padding-top: 77px;
            flex-direction: row;
            padding-bottom: 72px;
            justify-content: center;
          }
          .hero6-container {
            flex: 0 0 auto;
            width: 675px;
            height: auto;
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .hero6-thq-image-frame-inner-elm {
            width: 581px;
            height: 485px;
            padding-bottom: 13px;
          }
          .hero6-image {
            width: 596px;
            height: 485px;
            object-fit: cover;
          }
          .hero6-thq-max-width-elm {
            width: 796px;
            align-self: center;
          }
          .hero6-thq-column-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            flex: 1;
            display: flex;
            align-items: flex-start;
            flex-direction: column;
          }
          .hero6-thq-content-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: flex-start;
            flex-direction: column;
          }
          .hero6-thq-text-elm2 {
            width: 710px;
          }
          .hero6-thq-actions-elm {
            gap: var(--dl-layout-space-unit);
            display: flex;
            align-items: flex-start;
          }
          .hero6-text1 {
            display: inline-block;
          }
          .hero6-text5 {
            display: inline-block;
          }
          @media (max-width: 991px) {
            .hero6-thq-max-width-elm {
              flex-direction: column;
            }
          }
          @media (max-width: 479px) {
            .hero6-thq-text-elm1 {
              text-align: center;
            }
            .hero6-thq-text-elm2 {
              text-align: center;
            }
            .hero6-thq-actions-elm {
              width: 100%;
              flex-direction: column;
            }
          }
        `}
      </style>
    </>
  )
}

Hero6.defaultProps = {
  content1: undefined,
  heading1: undefined,
  imageAlt4: 'image',
  imageSrc4: '/sciadv.adt8104-f1-500h.jpg',
}

Hero6.propTypes = {
  content1: PropTypes.element,
  heading1: PropTypes.element,
  imageAlt4: PropTypes.string,
  imageSrc4: PropTypes.string,
}

export default Hero6
