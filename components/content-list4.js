import React, { Fragment } from 'react'

import PropTypes from 'prop-types'
import { useTranslations } from 'next-intl'

const ContentList4 = (props) => {
  return (
    <>
      <div className="content-list4-container thq-section-padding">
        <div className="content-list4-thq-max-width-elm thq-flex-column thq-section-max-width">
          <div className="content-list4-thq-content-elm1 thq-flex-column">
            <ul className="content-list4-ul1 thq-flex-column">
              <li className="content-list4-li10 thq-flex-column list-item">
                <h2 className="content-list4-thq-heading7-elm thq-heading-2">
                  {props.heading7 ?? (
                    <Fragment>
                      <span className="content-list4-text14">Prop Content</span>
                    </Fragment>
                  )}
                </h2>
                <p className="content-list4-thq-content7-elm thq-body-small">
                  {props.content7 ?? (
                    <Fragment>
                      <span className="content-list4-text29">Prop Content</span>
                    </Fragment>
                  )}
                </p>
                <ul className="content-list4-ul2 thq-flex-column">
                  <li className="list-item">
                    <h3 className="thq-heading-3">
                      {props.heading8 ?? (
                        <Fragment>
                          <span className="content-list4-text10">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </h3>
                    <p className="thq-body-small">
                      {props.content2 ?? (
                        <Fragment>
                          <span className="content-list4-text27">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </p>
                  </li>
                  <li className="list-item">
                    <h3 className="thq-heading-3">
                      {props.heading9 ?? (
                        <Fragment>
                          <span className="content-list4-text15">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </h3>
                    <p className="thq-body-small">
                      {props.content9 ?? (
                        <Fragment>
                          <span className="content-list4-text23">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </p>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
          <div className="content-list4-thq-content-elm2 thq-flex-column">
            <ul className="content-list4-ul3 thq-flex-column">
              <li className="content-list4-li13 thq-flex-column list-item">
                <h2 className="content-list4-thq-heading1-elm thq-heading-2">
                  {props.heading1 ?? (
                    <Fragment>
                      <span className="content-list4-text11">Prop Content</span>
                    </Fragment>
                  )}
                </h2>
                <p className="content-list4-thq-content1-elm thq-body-small">
                  {props.content1 ?? (
                    <Fragment>
                      <span className="content-list4-text21">Prop Content</span>
                    </Fragment>
                  )}
                </p>
                <ul className="content-list4-ul4 thq-flex-column">
                  <li className="list-item">
                    <h3 className="thq-heading-3">
                      {props.heading2 ?? (
                        <Fragment>
                          <span className="content-list4-text34">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </h3>
                    <p className="thq-body-small">
                      {props.content2 ?? (
                        <Fragment>
                          <span className="content-list4-text27">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </p>
                  </li>
                  <li className="list-item">
                    <h3 className="thq-heading-3">
                      {props.heading3 ?? (
                        <Fragment>
                          <span className="content-list4-text19">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </h3>
                    <p className="thq-body-small">
                      {props.content3 ?? (
                        <Fragment>
                          <span className="content-list4-text30">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </p>
                  </li>
                  <li className="list-item">
                    <h3 className="thq-heading-3">
                      {props.heading4 ?? (
                        <Fragment>
                          <span className="content-list4-text32">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </h3>
                    <p className="thq-body-small">
                      {props.content4 ?? (
                        <Fragment>
                          <span className="content-list4-text18">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </p>
                  </li>
                  <li className="list-item">
                    <h3 className="thq-heading-3">
                      {props.heading5 ?? (
                        <Fragment>
                          <span className="content-list4-text26">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </h3>
                    <p className="thq-body-small">
                      {props.content5 ?? (
                        <Fragment>
                          <span className="content-list4-text13">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </p>
                  </li>
                  <li className="list-item">
                    <h3 className="thq-heading-3">
                      {props.heading6 ?? (
                        <Fragment>
                          <span className="content-list4-text28">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </h3>
                    <p className="thq-body-small">
                      {props.content6 ?? (
                        <Fragment>
                          <span className="content-list4-text25">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </p>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
          <div className="content-list4-thq-content-elm3 thq-flex-column">
            <ul className="content-list4-ul5 thq-flex-column">
              <li className="content-list4-li19 thq-flex-column list-item">
                <h2 className="content-list4-thq-heading10-elm thq-heading-2">
                  {props.heading10 ?? (
                    <Fragment>
                      <span className="content-list4-text20">Prop Content</span>
                    </Fragment>
                  )}
                </h2>
                <p className="content-list4-thq-content10-elm thq-body-small">
                  {props.content10 ?? (
                    <Fragment>
                      <span className="content-list4-text33">Prop Content</span>
                    </Fragment>
                  )}
                </p>
                <ul className="content-list4-ul6 thq-flex-column">
                  <li className="list-item">
                    <h3 className="thq-heading-3">
                      {props.heading11 ?? (
                        <Fragment>
                          <span className="content-list4-text22">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </h3>
                    <p className="thq-body-small">
                      {props.content11 ?? (
                        <Fragment>
                          <span className="content-list4-text31">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </p>
                  </li>
                  <li className="list-item">
                    <h3 className="thq-heading-3">
                      {props.heading12 ?? (
                        <Fragment>
                          <span className="content-list4-text24">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </h3>
                    <p className="thq-body-small">
                      {props.content12 ?? (
                        <Fragment>
                          <span className="content-list4-text12">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </p>
                  </li>
                  <li className="list-item">
                    <h3 className="thq-heading-3">
                      {props.heading13 ?? (
                        <Fragment>
                          <span className="content-list4-text17">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </h3>
                    <p className="thq-body-small">
                      {props.content13 ?? (
                        <Fragment>
                          <span className="content-list4-text16">
                            Prop Content
                          </span>
                        </Fragment>
                      )}
                    </p>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .content-list4-container {
            width: 100%;
            height: auto;
            display: flex;
            position: relative;
            align-items: center;
            flex-direction: column;
          }
          .content-list4-thq-max-width-elm {
            width: 100%;
            display: flex;
            max-width: var(--dl-layout-size-maxwidth);
            align-items: center;
            flex-direction: column;
          }
          .content-list4-thq-content-elm1 {
            align-self: stretch;
            align-items: flex-start;
          }
          .content-list4-ul1 {
            align-items: flex-start;
          }
          .content-list4-li10 {
            align-items: flex-start;
          }
          .content-list4-thq-heading7-elm {
            align-self: center;
            text-align: center;
          }
          .content-list4-thq-content7-elm {
            margin-bottom: var(--dl-layout-space-halfunit);
          }
          .content-list4-ul2 {
            align-items: flex-start;
            padding-left: var(--dl-layout-space-fiveunits);
          }
          .content-list4-thq-content-elm2 {
            align-self: stretch;
            align-items: flex-start;
          }
          .content-list4-ul3 {
            align-items: flex-start;
          }
          .content-list4-li13 {
            align-items: flex-start;
          }
          .content-list4-thq-heading1-elm {
            align-self: center;
            text-align: center;
          }
          .content-list4-thq-content1-elm {
            margin-bottom: var(--dl-layout-space-halfunit);
          }
          .content-list4-ul4 {
            align-items: flex-start;
            padding-left: var(--dl-layout-space-fiveunits);
          }
          .content-list4-thq-content-elm3 {
            align-self: stretch;
            align-items: flex-start;
          }
          .content-list4-ul5 {
            align-items: flex-start;
          }
          .content-list4-li19 {
            align-items: flex-start;
          }
          .content-list4-thq-heading10-elm {
            align-self: center;
            text-align: center;
          }
          .content-list4-thq-content10-elm {
            margin-bottom: var(--dl-layout-space-halfunit);
          }
          .content-list4-ul6 {
            align-items: flex-start;
            padding-left: var(--dl-layout-space-fiveunits);
          }
          .content-list4-text10 {
            display: inline-block;
          }
          .content-list4-text11 {
            display: inline-block;
          }
          .content-list4-text12 {
            display: inline-block;
          }
          .content-list4-text13 {
            display: inline-block;
          }
          .content-list4-text14 {
            display: inline-block;
          }
          .content-list4-text15 {
            display: inline-block;
          }
          .content-list4-text16 {
            display: inline-block;
          }
          .content-list4-text17 {
            display: inline-block;
          }
          .content-list4-text18 {
            display: inline-block;
          }
          .content-list4-text19 {
            display: inline-block;
          }
          .content-list4-text20 {
            display: inline-block;
          }
          .content-list4-text21 {
            display: inline-block;
          }
          .content-list4-text22 {
            display: inline-block;
          }
          .content-list4-text23 {
            display: inline-block;
          }
          .content-list4-text24 {
            display: inline-block;
          }
          .content-list4-text25 {
            display: inline-block;
          }
          .content-list4-text26 {
            display: inline-block;
          }
          .content-list4-text27 {
            display: inline-block;
          }
          .content-list4-text28 {
            display: inline-block;
          }
          .content-list4-text29 {
            display: inline-block;
          }
          .content-list4-text30 {
            display: inline-block;
          }
          .content-list4-text31 {
            display: inline-block;
          }
          .content-list4-text32 {
            display: inline-block;
          }
          .content-list4-text33 {
            display: inline-block;
          }
          .content-list4-text34 {
            display: inline-block;
          }
          @media (max-width: 767px) {
            .content-list4-ul2 {
              padding-left: var(--dl-layout-space-threeunits);
            }
            .content-list4-ul4 {
              padding-left: var(--dl-layout-space-threeunits);
            }
            .content-list4-ul6 {
              padding-left: var(--dl-layout-space-threeunits);
            }
          }
          @media (max-width: 479px) {
            .content-list4-ul2 {
              padding-left: var(--dl-layout-space-oneandhalfunits);
            }
            .content-list4-ul4 {
              padding-left: var(--dl-layout-space-oneandhalfunits);
            }
            .content-list4-ul6 {
              padding-left: var(--dl-layout-space-oneandhalfunits);
            }
          }
        `}
      </style>
    </>
  )
}

ContentList4.defaultProps = {
  heading8: undefined,
  heading1: undefined,
  content12: undefined,
  content5: undefined,
  heading7: undefined,
  heading9: undefined,
  content13: undefined,
  heading13: undefined,
  content4: undefined,
  heading3: undefined,
  heading10: undefined,
  content1: undefined,
  heading11: undefined,
  content9: undefined,
  heading12: undefined,
  content6: undefined,
  heading5: undefined,
  content2: undefined,
  heading6: undefined,
  content7: undefined,
  content3: undefined,
  content11: undefined,
  heading4: undefined,
  content10: undefined,
  heading2: undefined,
}

ContentList4.propTypes = {
  heading8: PropTypes.element,
  heading1: PropTypes.element,
  content12: PropTypes.element,
  content5: PropTypes.element,
  heading7: PropTypes.element,
  heading9: PropTypes.element,
  content13: PropTypes.element,
  heading13: PropTypes.element,
  content4: PropTypes.element,
  heading3: PropTypes.element,
  heading10: PropTypes.element,
  content1: PropTypes.element,
  heading11: PropTypes.element,
  content9: PropTypes.element,
  heading12: PropTypes.element,
  content6: PropTypes.element,
  heading5: PropTypes.element,
  content2: PropTypes.element,
  heading6: PropTypes.element,
  content7: PropTypes.element,
  content3: PropTypes.element,
  content11: PropTypes.element,
  heading4: PropTypes.element,
  content10: PropTypes.element,
  heading2: PropTypes.element,
}

export default ContentList4
