export interface SectionProgress{
    userId:number,
    sectionId:number,
    iscompleted:boolean
}


export interface SectionProgressRedux{
    AllSectionProgress:SectionProgress[],
    sectionprogress: SectionProgress | null,
    loading:boolean,
    error:string | null;
}