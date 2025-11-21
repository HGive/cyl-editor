import { useAppDispatch, useAppSelector } from "@redux/hooks";
import { setSelectedNoteFormByClass , setSelectedUserTemplate } from "@redux/slices/formSlice";
import { Select } from "../common/CommonElements";

const NoteFormSelector = () => {
  const dispatch = useAppDispatch();
  const noteTypes = useAppSelector((state) => state.form.noteTypes); // 모든 양식 가져오기
  const selectedNoteClassName = useAppSelector((state) => state.form.selectedNoteClassName);

  // const selectedClassName = noteTypes.find(note => note.korName === selectedKorName)?.className;
  const handleNoteTypeChange = (e) => {
    const selectedClass = e.target.value;
    const selectedOption = e.target.options[e.target.selectedIndex];

    const selectedType = selectedOption.getAttribute("data-type");
    const templateId = selectedOption.getAttribute("data-id");

    if (selectedType === "user") {
      dispatch(setSelectedUserTemplate({ id: Number(templateId), title: selectedClass }));
    } else {
      dispatch(setSelectedNoteFormByClass(selectedClass));
    }
  };

  return (
    <Select
      value={selectedNoteClassName || "select"} // 선택된 양식의 className 사용
      onChange={handleNoteTypeChange} // 선택 시 className 전달
    >
      <option value="select">선택</option>
      {noteTypes.map((form, idx) => (
        <option key={idx} value={form.className} data-id={form.templateId} data-type={form.type}>
          {form.korName}
        </option>
      ))}
    </Select>
  );
};

export default NoteFormSelector;