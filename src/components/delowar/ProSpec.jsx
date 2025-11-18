import DOMPurify from 'dompurify';
import root from 'react-shadow';

const ProductDescription = ({ productInfo }) => {
  const sanitizedDescription = DOMPurify.sanitize(productInfo?.product_descriptions || '');

  return (
    <root.div>
      <style>
        {`
          /* Custom styles specific to the shadow DOM */
          .product-description {
            background-color: white;
            padding: 10px;
          }
        `}
      </style>
      <div className="product-description" dangerouslySetInnerHTML={{ __html: sanitizedDescription }}></div>
    </root.div>
  );
};
export default ProductDescription