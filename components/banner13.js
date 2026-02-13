import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const Banner13 = (props) => {
  return (
    <>
      <div className="banner13-container1 thq-section-padding">
        <div className="banner13-thq-max-width-elm thq-section-max-width">
          <div className="banner13-container2">
            <h2 className="banner13-thq-title-elm thq-heading-2">
              {props.heading1 ?? (
                <Fragment>
                  <span className="banner13-text6">
                    <span>For Participants</span>
                    <br></br>
                  </span>
                </Fragment>
              )}
            </h2>
            <h3 className="banner13-text1 thq-heading-3">
              {props.content1 ?? (
                <Fragment>
                  <span className="banner13-text2">
                    <span>
                      Please see below for currently recruiting studies. Contact
                      trends-lab@pennmedicine.upenn.edu for questions or further
                      information.
                    </span>
                    <br></br>
                    <br></br>
                  </span>
                </Fragment>
              )}
            </h3>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .banner13-container1 {
            gap: var(--dl-layout-space-unit);
            display: flex;
            position: relative;
            align-items: center;
            border-color: var(--color-on-surface);
            border-width: 1px;
            background-size: cover;
            background-image: url('https://play.teleporthq.io/static/svg/default-img.svg');
          }
          .banner13-thq-max-width-elm {
            gap: var(--dl-layout-space-oneandhalfunits);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .banner13-container2 {
            gap: var(--dl-layout-space-halfunit);
            display: flex;
            align-items: center;
            flex-direction: column;
          }
          .banner13-thq-title-elm {
            text-align: center;
          }
          .banner13-text1 {
            text-align: center;
          }
          .banner13-text2 {
            display: inline-block;
          }
          .banner13-text6 {
            display: inline-block;
          }
        `}
      </style>
    </>
  )
}

Banner13.defaultProps = {
  content1: undefined,
  heading1: undefined,
}

Banner13.propTypes = {
  content1: PropTypes.element,
  heading1: PropTypes.element,
}

export default Banner13
