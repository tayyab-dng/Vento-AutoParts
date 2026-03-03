export interface Manufacturer {
    manufacturerId: number;
    manufacturerName: string;
}

export interface ManufacturersResponse {
    manufacturers: Manufacturer[];
}

export interface Model {
    modelId: number;
    modelName: string;
    modelYearFrom: string;
    modelYearTo: string;
}

export interface ModelsResponse {
    models: Model[];
}

export interface Vehicle {
    vehicleId: number;
    manufacturerName: string;
    modelName: string;
    typeEngineName: string;
}

export interface VehiclesResponse {
    modelTypes: Vehicle[];
}

export interface Category {
    level: number;
    categoryName1: string;
    categoryId1: number;
    categoryName2: string | null;
    categoryId2: number | null;
    categoryName3: string | null;
    categoryId3: number | null;
    categoryName4: string | null;
    categoryId4: number | null;
}

export interface CategoriesResponse {
    data: {
        array: Category[];
    }
}

export interface VinResponse {
    vinStr: string;
    manufacturer: string;
    model: string;
    productionYear: number;
}

export interface ArticleSpecification {
    criteriaName: string;
    criteriaValue: string;
}

export interface Article {
    articleId: number;
    articleNo: string;
    supplierName: string;
    supplierId: number;
    articleProductName: string;
    productId: number;
    articleMediaType: string;
    articleMediaFileName: string;
    s3image: string;
    allSpecifications?: ArticleSpecification[];
}

export interface ArticlesResponse {
    articles: Article[];
}

export interface CompatibleCar {
    carId: number;
    manufacturerName: string;
    modelName: string;
    typeEngineName: string;
    constructionIntervalStart: string;
    constructionIntervalEnd: string;
}
