import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Banner12 = (props) => {
  return (
    <>
      <div className="banner12-container1 thq-section-padding">
        <div className="banner12-thq-max-width-elm thq-section-max-width">
          <div className="banner12-container2">
            <h2 className="banner12-thq-title-elm thq-heading-2">
              {props.heading1 ?? (
                <Fragment>
                  <span className="banner12-text3">Company Name</span>
                </Fragment>
              )}
            </h2>
            <h3 className="banner12-text1 thq-heading-3">
              {props.content1 ?? (
                <Fragment>
                  <span className="banner12-text4">
                    Company mission statement
                  </span>
                </Fragment>
              )}
            </h3>
          </div>
          <button type="button" className="thq-button-filled">
            <span>
              {props.action1 ?? (
                <Fragment>
                  <span className="banner12-text5">Call to Action</span>
                </Fragment>
              )}
            </span>
          </button>
        </div>
      </div>
      <style jsx>
        {`
          .banner12-container1 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            position: relative;
            align-items: center;
          }
          .banner12-thq-max-width-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .banner12-container2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .banner12-thq-title-elm {
            text-align: center;
          }
          .banner12-text1 {
            text-align: center;
          }
          .banner12-text3 {
            display: inline-block;
          }
          .banner12-text4 {
            display: inline-block;
          }
          .banner12-text5 {
            display: inline-block;
          }
        `}
      </style>
    </>
  )
}

Banner12.defaultProps = {
  heading1: undefined,
  content1: undefined,
  action1: undefined,
}

Banner12.propTypes = {
  heading1: PropTypes.element,
  content1: PropTypes.element,
  action1: PropTypes.element,
}

export default Banner12
