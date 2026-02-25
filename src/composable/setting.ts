import {
  useValidationRules,
  ValidationResponse,
} from 'src/composable/validation-rules/validation-rules';
import { ref } from 'vue';

export const useSettingHelper = (): UseSettingHelper => {
  const validationRules = useValidationRules();

  const getValidationRules = (value: string): Array<ValidationResponse> => {
    const rules = ref<ValidationResponse[]>([]);
    value.split('|').forEach((rule) => {
      if (rule in validationRules) {
        rules.value.push(validationRules[rule]);
      }
    });
    return rules.value;
  };

  return { getValidationRules };
};

export interface UseSettingHelper {
  getValidationRules: (value: string) => Array<ValidationResponse>;
}
