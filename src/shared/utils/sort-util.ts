import { Sort } from 'src/shared/dtos/general-query.dto';

export const sortFunction = (sort: Sort) => {
  let sortObject: any = {};

  if (sort === Sort.Title) {
    sortObject = { title: 1 };
  } else if (sort === Sort.UpdatedAt) {
    sortObject = { updatedAt: -1 };
  } else {
    sortObject = { createdAt: -1 };
  }

  return sortObject;
};
