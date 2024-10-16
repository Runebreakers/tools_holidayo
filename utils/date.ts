import dayjs from "dayjs";

export const formatDate = (dateStr: string) => {
    // Format date using dayjs
    return dayjs(dateStr).format('DD.MM.YYYY');
  };