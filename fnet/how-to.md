# @flownet/form-iframe Developer Guide

## Overview

The `@flownet/form-iframe` library provides a simple and efficient way to embed iframes into your React projects. By leveraging this library, developers can easily integrate external content such as forms, videos, and more into their applications. The key feature of this library is its ability to create responsive iframe components with minimal setup.

## Installation

To install the `@flownet/form-iframe` library in your project, you can use either npm or yarn. Run one of the following commands in your project directory:

Using npm:
```bash
npm install @flownet/form-iframe
```

Using yarn:
```bash
yarn add @flownet/form-iframe
```

## Usage

To use the `@flownet/form-iframe` library, import it into your React component and provide it with the necessary props. The primary prop to pass is `src`, which specifies the URL of the content you want to display within the iframe.

### Example

Below is an example of how to use `@flownet/form-iframe` to embed an external form into your application:

```jsx
import React from 'react';
import FormIframe from '@flownet/form-iframe';

const MyApp = () => {
  return (
    <div style={{ width: '600px', height: '400px' }}>
      <FormIframe src="https://example.com/form" />
    </div>
  );
};

export default MyApp;
```

## Examples

Here are some typical use cases where `@flownet/form-iframe` can be used effectively:

1. **Embedding a YouTube Video:**

   ```jsx
   import React from 'react';
   import FormIframe from '@flownet/form-iframe';

   const VideoEmbed = () => (
     <div style={{ width: '100%', height: '500px' }}>
       <FormIframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" />
     </div>
   );

   export default VideoEmbed;
   ```

2. **Displaying a Survey Form:**

   ```jsx
   import React from 'react';
   import FormIframe from '@flownet/form-iframe';

   const SurveyForm = () => (
     <div style={{ width: '700px', height: '500px' }}>
       <FormIframe src="https://surveysite.com/surveyform" />
     </div>
   );

   export default SurveyForm;
   ```

## Acknowledgement

The `@flownet/form-iframe` library relies on the flexibility of React for rendering components seamlessly. Special thanks to the React community for their ongoing contributions and support.