import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const CTA1 = (props) => {
  return (
    <>
      <div className="cta1-container thq-section-padding">
        <div className="cta1-thq-max-width-elm thq-section-max-width">
          <div className="cta1-thq-content-elm">
            <h2 className="cta1-thq-heading1-elm thq-heading-2">
              {props.heading1 ?? (
                <Fragment>
                  <span className="cta1-text2">
                    Call to action that excites the visitor to try your product
                  </span>
                </Fragment>
              )}
            </h2>
            <p className="cta1-thq-content1-elm thq-body-large">
              {props.content1 ?? (
                <Fragment>
                  <span className="cta1-text4">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Suspendisse varius enim in eros elementum tristique. Duis
                    cursus, mi quis viverra ornare, eros dolor interdum nulla,
                    ut commodo diam libero vitae erat.
                  </span>
                </Fragment>
              )}
            </p>
            <div className="cta1-thq-actions-elm">
              <button className="thq-button-filled cta1-thq-button-elm1">
                <span className="cta1-thq-action1-elm thq-body-small">
                  {props.action1 ?? (
                    <Fragment>
                      <span className="cta1-text3">Main action</span>
                    </Fragment>
                  )}
                </span>
              </button>
              <button className="thq-button-outline cta1-thq-button-elm2">
                <span className="cta1-thq-action2-elm thq-body-small">
                  {props.action2 ?? (
                    <Fragment>
                      <span className="cta1-text1">Secondary action</span>
                    </Fragment>
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .cta1-container {
            gap: var(--dl-layout-space-threeunits);
            display: flex;
            overflow: hidden;
            position: relative;
            flex-direction: column;
          }
          .cta1-thq-max-width-elm {
            width: 100%;
            display: flex;
            max-width: var(--dl-layout-size-maxwidth);
            align-items: center;
            flex-direction: column;
          }
          .cta1-thq-content-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-self: stretch;
            align-items: center;
            flex-direction: column;
          }
          .cta1-thq-heading1-elm {
            text-align: center;
          }
          .cta1-thq-content1-elm {
            text-align: center;
          }
          .cta1-thq-actions-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: flex-start;
          }
          .cta1-thq-action1-elm {
            text-align: center;
          }
          .cta1-thq-action2-elm {
            text-align: center;
          }
          .cta1-text1 {
            display: inline-block;
          }
          .cta1-text2 {
            display: inline-block;
          }
          .cta1-text3 {
            display: inline-block;
          }
          .cta1-text4 {
            display: inline-block;
          }
          @media (max-width: 479px) {
            .cta1-thq-actions-elm {
              width: 100%;
              flex-direction: column;
            }
            .cta1-thq-button-elm1 {
              width: 100%;
            }
            .cta1-thq-button-elm2 {
              width: 100%;
            }
          }
        `}
      </style>
    </>
  )
}

CTA1.defaultProps = {
  action2: undefined,
  heading1: undefined,
  action1: undefined,
  content1: undefined,
}

CTA1.propTypes = {
  action2: PropTypes.element,
  heading1: PropTypes.element,
  action1: PropTypes.element,
  content1: PropTypes.element,
}

export default CTA1
