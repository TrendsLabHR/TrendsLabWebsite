import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Banner1 = (props) => {
  return (
    <>
      <div
        className={`banner1-container1 thq-section-padding ${props.rootClassName} `}
      >
        <div className="banner1-thq-max-width-elm thq-section-max-width">
          <div className="banner1-container2">
            <h2 className="banner1-thq-title-elm thq-heading-2">
              {props.heading1 ?? (
                <Fragment>
                  <span className="banner1-text">
                    Advancing Neurological Health Research
                  </span>
                </Fragment>
              )}
            </h2>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .banner1-container1 {
            gap: var(--dl-layout-space-unit);
            height: 161px;
            display: flex;
            position: relative;
            align-items: center;
            padding-top: 0px;
            padding-left: 0px;
            padding-right: 0px;
            padding-bottom: 0px;
          }
          .banner1-thq-max-width-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .banner1-container2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .banner1-thq-title-elm {
            height: 68px;
            text-align: center;
          }
          .banner1-text {
            display: inline-block;
          }
          .banner1root-class-name {
            background-color: var(--color-outline);
          }
        `}
      </style>
    </>
  )
}

Banner1.defaultProps = {
  heading1: undefined,
  rootClassName: '',
}

Banner1.propTypes = {
  heading1: PropTypes.element,
  rootClassName: PropTypes.string,
}

export default Banner1
