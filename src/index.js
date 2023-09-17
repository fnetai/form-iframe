"use strict";

import React from "react";
import Layout from "@flownet/react-layout-asya";

export default (props) => {
  return (
    <Layout {...props}>
      <iframe
        style={{ width: "100%", height: "100%", border: "none" }}
        src={props.src}
        allowfullscreen
      ></iframe>
    </Layout>
  );
};