import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCutom]'
})
export class CutomDirective {

  constructor(private _eleref : ElementRef,
    private _rendrer : Renderer2
  ) { }


  @HostListener('input', ['$event'])
  onkeyupd(eve:Event){
    let inputcontrol=eve.target as HTMLInputElement;
    let val=inputcontrol.value.replace(/\s+/g,'')


    if(val.length > 16){
      val=val.substring(0, 16)
    }
   val=this.getchunckarr(val)
    inputcontrol.value=val
  }

  getchunckarr(str:string){
    let chunkArr: Array<string>=[]
    for(let i=0; i < str.length; i = i+4){
      let v=str.slice(i, i+4)
      chunkArr.push(v)

    }
    return chunkArr.join(" ")
  }



  // @HostListener('mouseover')
  // onclickk(){
  //   this._rendrer.setStyle(this._eleref.nativeElement, "backgroundColor", 'hotpink')
  // }

  // @HostListener('mouseout')
  // onnnnnd(){
  //   this._rendrer.setStyle(this._eleref.nativeElement, "backgroundColor", 'red')
  // }

  
  
}
