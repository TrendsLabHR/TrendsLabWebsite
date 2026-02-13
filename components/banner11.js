import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Banner11 = (props) => {
  return (
    <>
      <div className="banner11-container1 thq-section-padding">
        <div className="banner11-thq-max-width-elm thq-section-max-width">
          <div className="banner11-container2">
            <h2 className="banner11-thq-title-elm thq-heading-2">
              {props.heading1 ?? (
                <Fragment>
                  <span className="banner11-text2">Company Name</span>
                </Fragment>
              )}
            </h2>
            <h3 className="banner11-text1 thq-heading-3">
              {props.content1 ?? (
                <Fragment>
                  <span className="banner11-text3">
                    Company mission statement
                  </span>
                </Fragment>
              )}
            </h3>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .banner11-container1 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            position: relative;
            align-items: center;
          }
          .banner11-thq-max-width-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .banner11-container2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .banner11-thq-title-elm {
            text-align: center;
          }
          .banner11-text1 {
            text-align: center;
          }
          .banner11-text2 {
            display: inline-block;
          }
          .banner11-text3 {
            display: inline-block;
          }
        `}
      </style>
    </>
  )
}

Banner11.defaultProps = {
  heading1: undefined,
  content1: undefined,
}

Banner11.propTypes = {
  heading1: PropTypes.element,
  content1: PropTypes.element,
}

export default Banner11
