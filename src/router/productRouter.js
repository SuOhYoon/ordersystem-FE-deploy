import ProductListComponent from "@/components/ProductListComponent.vue";
import ProductCreate from "@/views/ProductCreate.vue";

export const productRouter = [
  {
    path: "/product/list",
    name: "ProductList",
    component: ProductListComponent,
    props: {isMyOrder: false, pageTitle: "전체주문조회"}
  },
  {
        path: "/product/manage"
        , name: "ProductManage"
        , component: ProductListComponent
        , props: {isAdmin: true, pageTitle:"상품관리"}
    }
    ,
    {
        path: "/product/create"
        , name: "ProductCreate"
        , component: ProductCreate
    }
];
