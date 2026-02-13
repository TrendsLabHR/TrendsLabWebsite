import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Banner26 = (props) => {
  return (
    <>
      <div className="banner26-container1 thq-section-padding">
        <div className="banner26-thq-max-width-elm thq-section-max-width">
          <div className="banner26-container2">
            <h2 className="banner26-thq-title-elm thq-heading-2">
              {props.heading1 ?? (
                <Fragment>
                  <span className="banner26-text4">Company Name</span>
                </Fragment>
              )}
            </h2>
            <h3 className="banner26-text1 thq-heading-3">
              {props.content1 ?? (
                <Fragment>
                  <span className="banner26-text5">
                    Company mission statement
                  </span>
                </Fragment>
              )}
            </h3>
          </div>
          <button type="button" className="banner26-button thq-button-filled">
            <span>
              {props.action1 ?? (
                <Fragment>
                  <span className="banner26-text3">Call to Action</span>
                </Fragment>
              )}
            </span>
          </button>
        </div>
      </div>
      <style jsx>
        {`
          .banner26-container1 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
          }
          .banner26-thq-max-width-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .banner26-container2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            z-index: 100;
            align-items: center;
            flex-direction: column;
          }
          .banner26-thq-title-elm {
            text-align: center;
          }
          .banner26-text1 {
            text-align: center;
          }
          .banner26-button {
            z-index: 100;
          }
          .banner26-text3 {
            display: inline-block;
          }
          .banner26-text4 {
            display: inline-block;
          }
          .banner26-text5 {
            display: inline-block;
          }
        `}
      </style>
    </>
  )
}

Banner26.defaultProps = {
  action1: undefined,
  heading1: undefined,
  content1: undefined,
}

Banner26.propTypes = {
  action1: PropTypes.element,
  heading1: PropTypes.element,
  content1: PropTypes.element,
}

export default Banner26
