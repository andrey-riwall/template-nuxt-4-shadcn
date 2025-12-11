class JsonDTO<T extends Record<string, any> = Record<string, any>> {
  public serialize() {
    const dto: T = Object.assign(this);

    Object.keys(dto).forEach((key) => {
      if (dto[key] === undefined) {
        delete dto[key];
      }
    });

    return {
      string: JSON.stringify(dto),
      dto: dto,
    };
  }
}

class FormDataDTO<T extends Record<string, any> = Record<string, any>> {
  public serialize() {
    const dto: T = Object.assign(this);

    const formData = new FormData();
    Object.keys(dto).forEach((key) => {
      if (dto[key] === undefined) {
        delete dto[key];
      } else if (
        typeof dto[key] === 'number' ||
        typeof dto[key] === 'boolean'
      ) {
        formData.append(key, String(dto[key]));
      } else {
        formData.append(key, dto[key]);
      }
    });

    return formData;
  }
}

export { JsonDTO, FormDataDTO };
