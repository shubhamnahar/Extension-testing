'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { 
  RefreshCw, 
  Trash2, 
  MousePointer, 
  Keyboard, 
  FileText, 
  Focus, 
  Hand, 
  Move, 
  Clipboard, 
  Pointer, 
  Scroll, 
  Play, 
  Sparkles,
  AlertCircle,
  X,
  Minimize2,
  Maximize2
} from 'lucide-react'

// Event categories and their colors
const EVENT_CATEGORIES: Record<string, { color: string; bgColor: string; icon: React.ReactNode }> = {
  mouse: { color: 'text-blue-600', bgColor: 'bg-blue-50 border-blue-200', icon: <MousePointer className="w-3 h-3" /> },
  keyboard: { color: 'text-green-600', bgColor: 'bg-green-50 border-green-200', icon: <Keyboard className="w-3 h-3" /> },
  form: { color: 'text-purple-600', bgColor: 'bg-purple-50 border-purple-200', icon: <FileText className="w-3 h-3" /> },
  focus: { color: 'text-orange-600', bgColor: 'bg-orange-50 border-orange-200', icon: <Focus className="w-3 h-3" /> },
  touch: { color: 'text-pink-600', bgColor: 'bg-pink-50 border-pink-200', icon: <Hand className="w-3 h-3" /> },
  drag: { color: 'text-cyan-600', bgColor: 'bg-cyan-50 border-cyan-200', icon: <Move className="w-3 h-3" /> },
  clipboard: { color: 'text-yellow-600', bgColor: 'bg-yellow-50 border-yellow-200', icon: <Clipboard className="w-3 h-3" /> },
  pointer: { color: 'text-indigo-600', bgColor: 'bg-indigo-50 border-indigo-200', icon: <Pointer className="w-3 h-3" /> },
  scroll: { color: 'text-teal-600', bgColor: 'bg-teal-50 border-teal-200', icon: <Scroll className="w-3 h-3" /> },
  media: { color: 'text-rose-600', bgColor: 'bg-rose-50 border-rose-200', icon: <Play className="w-3 h-3" /> },
  animation: { color: 'text-violet-600', bgColor: 'bg-violet-50 border-violet-200', icon: <Sparkles className="w-3 h-3" /> },
  other: { color: 'text-gray-600', bgColor: 'bg-gray-50 border-gray-200', icon: <AlertCircle className="w-3 h-3" /> },
}

interface EventLog {
  id: number
  type: string
  category: string
  target: string
  timestamp: Date
  data: Record<string, unknown>
}

export default function BrowserExtensionTestingPage() {
  const [eventLogs, setEventLogs] = useState<EventLog[]>([])
  const [isLoggerMinimized, setIsLoggerMinimized] = useState(false)
  const [isLoggerExpanded, setIsLoggerExpanded] = useState(false)
  const logIdRef = useRef(0)
  const logContainerRef = useRef<HTMLDivElement>(null)
  
  // Form state
  const [textValue, setTextValue] = useState('')
  const [passwordValue, setPasswordValue] = useState('')
  const [emailValue, setEmailValue] = useState('')
  const [numberValue, setNumberValue] = useState('')
  const [dateValue, setDateValue] = useState('')
  const [timeValue, setTimeValue] = useState('')
  const [datetimeValue, setDatetimeValue] = useState('')
  const [monthValue, setMonthValue] = useState('')
  const [weekValue, setWeekValue] = useState('')
  const [colorValue, setColorValue] = useState('#3b82f6')
  const [rangeValue, setRangeValue] = useState(50)
  const [urlValue, setUrlValue] = useState('')
  const [telValue, setTelValue] = useState('')
  const [searchValue, setSearchValue] = useState('')
  const [textareaValue, setTextareaValue] = useState('')
  const [selectedOption, setSelectedOption] = useState('')
  const [multiSelectValues, setMultiSelectValues] = useState<string[]>([])
  const [radioValue, setRadioValue] = useState('option1')
  const [checkboxValues, setCheckboxValues] = useState<string[]>([])
  const [switchValue, setSwitchValue] = useState(false)
  const [progressValue, setProgressValue] = useState(45)
  const [sliderValue, setSliderValue] = useState([50])
  const [outputValue, setOutputValue] = useState(0)
  const [meterValue, setMeterValue] = useState(0.7)
  const [contentEditableValue, setContentEditableValue] = useState('Click here to edit this content')
  const [draggedItem, setDraggedItem] = useState<string | null>(null)

  // Get event category
  const getEventCategory = (eventType: string): string => {
    const mouseEvents = ['click', 'dblclick', 'mousedown', 'mouseup', 'mouseover', 'mouseout', 'mousemove', 'mouseenter', 'mouseleave', 'contextmenu', 'wheel']
    const keyboardEvents = ['keydown', 'keyup', 'keypress']
    const formEvents = ['change', 'input', 'submit', 'reset', 'select', 'invalid']
    const focusEvents = ['focus', 'blur', 'focusin', 'focusout']
    const touchEvents = ['touchstart', 'touchend', 'touchmove', 'touchcancel']
    const dragEvents = ['drag', 'dragstart', 'dragend', 'dragover', 'dragenter', 'dragleave', 'drop']
    const clipboardEvents = ['copy', 'cut', 'paste']
    const pointerEvents = ['pointerdown', 'pointerup', 'pointermove', 'pointerover', 'pointerout', 'pointerenter', 'pointerleave']
    const scrollEvents = ['scroll']
    const mediaEvents = ['play', 'pause', 'ended', 'volumechange']
    const animationEvents = ['animationstart', 'animationend', 'transitionend']

    if (mouseEvents.includes(eventType)) return 'mouse'
    if (keyboardEvents.includes(eventType)) return 'keyboard'
    if (formEvents.includes(eventType)) return 'form'
    if (focusEvents.includes(eventType)) return 'focus'
    if (touchEvents.includes(eventType)) return 'touch'
    if (dragEvents.includes(eventType)) return 'drag'
    if (clipboardEvents.includes(eventType)) return 'clipboard'
    if (pointerEvents.includes(eventType)) return 'pointer'
    if (scrollEvents.includes(eventType)) return 'scroll'
    if (mediaEvents.includes(eventType)) return 'media'
    if (animationEvents.includes(eventType)) return 'animation'
    return 'other'
  }

  // Log event function
  const logEvent = useCallback((eventType: string, event: React.SyntheticEvent | Event, additionalData?: Record<string, unknown>) => {
    const target = event.target as HTMLElement
    const targetName = target.tagName.toLowerCase() + (target.id ? `#${target.id}` : '') + (target.className && typeof target.className === 'string' ? `.${target.className.split(' ').join('.')}` : '')
    
    const category = getEventCategory(eventType)
    
    let data: Record<string, unknown> = {}
    
    // Extract relevant data based on event type
    if (['keydown', 'keyup', 'keypress'].includes(eventType)) {
      const e = event as React.KeyboardEvent | KeyboardEvent
      data = {
        key: e.key,
        code: 'code' in e ? e.code : '',
        keyCode: 'keyCode' in e ? e.keyCode : '',
        ctrlKey: e.ctrlKey,
        shiftKey: e.shiftKey,
        altKey: e.altKey,
        metaKey: e.metaKey,
      }
    } else if (['click', 'dblclick', 'mousedown', 'mouseup', 'mouseover', 'mouseout', 'mousemove', 'contextmenu'].includes(eventType)) {
      const e = event as React.MouseEvent | MouseEvent
      data = {
        clientX: e.clientX,
        clientY: e.clientY,
        pageX: e.pageX,
        pageY: e.pageY,
        button: e.button,
        buttons: e.buttons,
      }
    } else if (['wheel'].includes(eventType)) {
      const e = event as React.WheelEvent | WheelEvent
      data = {
        deltaX: e.deltaX,
        deltaY: e.deltaY,
        deltaZ: 'deltaZ' in e ? e.deltaZ : 0,
      }
    } else if (eventType === 'scroll') {
      const e = event as React.UIEvent | UIEvent
      const target = e.target as HTMLElement
      data = {
        scrollTop: target.scrollTop,
        scrollLeft: target.scrollLeft,
      }
    } else if (['change', 'input'].includes(eventType)) {
      const e = event as React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> | Event
      const target = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      data = {
        value: target.value,
        type: target.type,
        name: target.name,
      }
    } else if (['focus', 'blur', 'focusin', 'focusout'].includes(eventType)) {
      data = {
        relatedTarget: (event as FocusEvent).relatedTarget?.constructor.name || null,
      }
    } else if (['touchstart', 'touchend', 'touchmove', 'touchcancel'].includes(eventType)) {
      const e = event as React.TouchEvent | TouchEvent
      data = {
        touches: e.touches.length,
        changedTouches: e.changedTouches.length,
      }
    } else if (['drag', 'dragstart', 'dragend', 'dragover', 'dragenter', 'dragleave', 'drop'].includes(eventType)) {
      const e = event as React.DragEvent | DragEvent
      data = {
        dataTransfer: e.dataTransfer?.types || [],
        clientX: e.clientX,
        clientY: e.clientY,
      }
    } else if (['copy', 'cut', 'paste'].includes(eventType)) {
      const e = event as React.ClipboardEvent | ClipboardEvent
      data = {
        clipboardData: e.clipboardData?.types || [],
      }
    } else if (['pointerdown', 'pointerup', 'pointermove', 'pointerover', 'pointerout', 'pointerenter', 'pointerleave'].includes(eventType)) {
      const e = event as React.PointerEvent | PointerEvent
      data = {
        pointerId: e.pointerId,
        pointerType: e.pointerType,
        clientX: e.clientX,
        clientY: e.clientY,
        pressure: e.pressure,
      }
    }

    if (additionalData) {
      data = { ...data, ...additionalData }
    }

    const log: EventLog = {
      id: ++logIdRef.current,
      type: eventType,
      category,
      target: targetName.slice(0, 50),
      timestamp: new Date(),
      data,
    }

    setEventLogs(prev => [...prev.slice(-499), log]) // Keep last 500 logs
  }, [])

  // Auto-scroll to bottom
  useEffect(() => {
    if (logContainerRef.current && !isLoggerMinimized) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight
    }
  }, [eventLogs, isLoggerMinimized])

  // Clear logs
  const clearLogs = () => {
    setEventLogs([])
    logIdRef.current = 0
  }

  // Hard refresh
  const hardRefresh = () => {
    // Clear caches and reload
    if ('caches' in window) {
      caches.keys().then(names => {
        names.forEach(name => caches.delete(name))
      })
    }
    // Force reload
    window.location.reload()
  }

  // Get category info
  const getCategoryInfo = (category: string) => {
    return EVENT_CATEGORIES[category] || EVENT_CATEGORIES.other
  }

  // Create event handler factory
  const createEventHandler = (eventType: string) => {
    return (e: React.SyntheticEvent | Event) => {
      logEvent(eventType, e)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pb-96">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Browser Extension Testing Ground</h1>
            <p className="text-sm text-gray-500">Comprehensive form elements and event testing</p>
          </div>
          <Button 
            onClick={hardRefresh}
            variant="destructive"
            className="flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Hard Refresh
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-blue-600">{eventLogs.length}</div>
              <div className="text-sm text-gray-500">Events Logged</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-green-600">
                {new Set(eventLogs.map(e => e.type)).size}
              </div>
              <div className="text-sm text-gray-500">Event Types</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-purple-600">
                {new Set(eventLogs.map(e => e.category)).size}
              </div>
              <div className="text-sm text-gray-500">Categories</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-orange-600">
                {new Set(eventLogs.map(e => e.target)).size}
              </div>
              <div className="text-sm text-gray-500">Elements</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="text-inputs" className="w-full">
          <TabsList className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-8 gap-1 h-auto p-1">
            <TabsTrigger value="text-inputs" className="text-xs md:text-sm">Text Inputs</TabsTrigger>
            <TabsTrigger value="selection" className="text-xs md:text-sm">Selection</TabsTrigger>
            <TabsTrigger value="buttons" className="text-xs md:text-sm">Buttons</TabsTrigger>
            <TabsTrigger value="html5" className="text-xs md:text-sm">HTML5</TabsTrigger>
            <TabsTrigger value="interactive" className="text-xs md:text-sm">Interactive</TabsTrigger>
            <TabsTrigger value="media" className="text-xs md:text-sm">Media</TabsTrigger>
            <TabsTrigger value="drag-drop" className="text-xs md:text-sm">Drag & Drop</TabsTrigger>
            <TabsTrigger value="events" className="text-xs md:text-sm">Event Demo</TabsTrigger>
          </TabsList>

          {/* Text Inputs Tab */}
          <TabsContent value="text-inputs" className="mt-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Basic Text Inputs</CardTitle>
                  <CardDescription>Standard text input fields</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="text-input">Text Input</Label>
                    <Input
                      id="text-input"
                      type="text"
                      placeholder="Enter text..."
                      value={textValue}
                      onClick={createEventHandler('click')}
                      onDoubleClick={createEventHandler('dblclick')}
                      onMouseEnter={createEventHandler('mouseenter')}
                      onMouseLeave={createEventHandler('mouseleave')}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                      onChange={(e) => {
                        setTextValue(e.target.value)
                        logEvent('change', e)
                      }}
                      onInput={createEventHandler('input')}
                      onKeyDown={createEventHandler('keydown')}
                      onKeyUp={createEventHandler('keyup')}
                      onCopy={createEventHandler('copy')}
                      onCut={createEventHandler('cut')}
                      onPaste={createEventHandler('paste')}
                    />
                  </div>
                  <div>
                    <Label htmlFor="password-input">Password Input</Label>
                    <Input 
                      id="password-input"
                      type="password"
                      placeholder="Enter password..."
                      value={passwordValue}
                      onChange={(e) => {
                        setPasswordValue(e.target.value)
                        logEvent('change', e)
                      }}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email-input">Email Input</Label>
                    <Input 
                      id="email-input"
                      type="email"
                      placeholder="email@example.com"
                      value={emailValue}
                      onChange={(e) => {
                        setEmailValue(e.target.value)
                        logEvent('change', e)
                      }}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                    />
                  </div>
                  <div>
                    <Label htmlFor="url-input">URL Input</Label>
                    <Input 
                      id="url-input"
                      type="url"
                      placeholder="https://example.com"
                      value={urlValue}
                      onChange={(e) => {
                        setUrlValue(e.target.value)
                        logEvent('change', e)
                      }}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                    />
                  </div>
                  <div>
                    <Label htmlFor="tel-input">Telephone Input</Label>
                    <Input 
                      id="tel-input"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={telValue}
                      onChange={(e) => {
                        setTelValue(e.target.value)
                        logEvent('change', e)
                      }}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                    />
                  </div>
                  <div>
                    <Label htmlFor="search-input">Search Input</Label>
                    <Input 
                      id="search-input"
                      type="search"
                      placeholder="Search..."
                      value={searchValue}
                      onChange={(e) => {
                        setSearchValue(e.target.value)
                        logEvent('change', e)
                      }}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Date & Time Inputs</CardTitle>
                  <CardDescription>Date and time selection fields</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="date-input">Date Input</Label>
                    <Input 
                      id="date-input"
                      type="date"
                      value={dateValue}
                      onChange={(e) => {
                        setDateValue(e.target.value)
                        logEvent('change', e)
                      }}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                    />
                  </div>
                  <div>
                    <Label htmlFor="time-input">Time Input</Label>
                    <Input 
                      id="time-input"
                      type="time"
                      value={timeValue}
                      onChange={(e) => {
                        setTimeValue(e.target.value)
                        logEvent('change', e)
                      }}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                    />
                  </div>
                  <div>
                    <Label htmlFor="datetime-input">DateTime Local</Label>
                    <Input 
                      id="datetime-input"
                      type="datetime-local"
                      value={datetimeValue}
                      onChange={(e) => {
                        setDatetimeValue(e.target.value)
                        logEvent('change', e)
                      }}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                    />
                  </div>
                  <div>
                    <Label htmlFor="month-input">Month Input</Label>
                    <Input 
                      id="month-input"
                      type="month"
                      value={monthValue}
                      onChange={(e) => {
                        setMonthValue(e.target.value)
                        logEvent('change', e)
                      }}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                    />
                  </div>
                  <div>
                    <Label htmlFor="week-input">Week Input</Label>
                    <Input 
                      id="week-input"
                      type="week"
                      value={weekValue}
                      onChange={(e) => {
                        setWeekValue(e.target.value)
                        logEvent('change', e)
                      }}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Special Inputs</CardTitle>
                  <CardDescription>Color, range, file, and number inputs</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="number-input">Number Input</Label>
                    <Input 
                      id="number-input"
                      type="number"
                      placeholder="0"
                      value={numberValue}
                      onChange={(e) => {
                        setNumberValue(e.target.value)
                        logEvent('change', e)
                      }}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                    />
                  </div>
                  <div>
                    <Label htmlFor="color-input">Color Picker: {colorValue}</Label>
                    <div className="flex items-center gap-2">
                      <Input 
                        id="color-input"
                        type="color"
                        value={colorValue}
                        onChange={(e) => {
                          setColorValue(e.target.value)
                          logEvent('change', e)
                        }}
                        onFocus={createEventHandler('focus')}
                        onBlur={createEventHandler('blur')}
                        className="w-16 h-10 p-1"
                      />
                      <span className="text-sm text-gray-500">{colorValue}</span>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="range-input">Range Slider: {rangeValue}</Label>
                    <input
                      id="range-input"
                      type="range"
                      min="0"
                      max="100"
                      value={rangeValue}
                      onChange={(e) => {
                        setRangeValue(parseInt(e.target.value))
                        logEvent('change', e)
                      }}
                      onInput={createEventHandler('input')}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                  </div>
                  <div>
                    <Label htmlFor="file-input">File Input</Label>
                    <Input 
                      id="file-input"
                      type="file"
                      onChange={createEventHandler('change')}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                      className="cursor-pointer"
                    />
                  </div>
                  <div>
                    <Label>Hidden Input (invisible)</Label>
                    <input
                      type="hidden"
                      id="hidden-input"
                      name="hidden-field"
                      value="hidden-value-123"
                    />
                    <p className="text-xs text-gray-400">Hidden input present in DOM</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2 lg:col-span-3">
                <CardHeader>
                  <CardTitle className="text-lg">Textarea</CardTitle>
                  <CardDescription>Multi-line text input</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="textarea-input">Textarea (5 rows)</Label>
                    <Textarea 
                      id="textarea-input"
                      placeholder="Enter your message here..."
                      rows={5}
                      value={textareaValue}
                      onChange={(e) => {
                        setTextareaValue(e.target.value)
                        logEvent('change', e)
                      }}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                      onInput={createEventHandler('input')}
                      onSelect={createEventHandler('select')}
                      className="resize-y"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Selection Tab */}
          <TabsContent value="selection" className="mt-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Checkboxes</CardTitle>
                  <CardDescription>Multiple selection checkboxes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {['Option A', 'Option B', 'Option C', 'Option D'].map((option, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`checkbox-${i}`}
                        checked={checkboxValues.includes(option)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setCheckboxValues([...checkboxValues, option])
                          } else {
                            setCheckboxValues(checkboxValues.filter(v => v !== option))
                          }
                        }}
                        onClick={createEventHandler('click')}
                        onFocus={createEventHandler('focus')}
                        onBlur={createEventHandler('blur')}
                      />
                      <Label htmlFor={`checkbox-${i}`}>{option}</Label>
                    </div>
                  ))}
                  <p className="text-sm text-gray-500">Selected: {checkboxValues.join(', ') || 'None'}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Radio Buttons</CardTitle>
                  <CardDescription>Single selection radio buttons</CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup 
                    value={radioValue} 
                    onValueChange={(value) => {
                      setRadioValue(value)
                      logEvent('change', new Event('change'))
                    }}
                  >
                    {['option1', 'option2', 'option3'].map((option) => (
                      <div key={option} className="flex items-center space-x-2">
                        <RadioGroupItem 
                          value={option} 
                          id={`radio-${option}`}
                          onClick={createEventHandler('click')}
                          onFocus={createEventHandler('focus')}
                          onBlur={createEventHandler('blur')}
                        />
                        <Label htmlFor={`radio-${option}`}>Option {option.slice(-1)}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                  <p className="text-sm text-gray-500 mt-2">Selected: {radioValue}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Select Dropdown</CardTitle>
                  <CardDescription>Single selection dropdown</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="select-single">Select Option</Label>
                    <select
                      id="select-single"
                      value={selectedOption}
                      onChange={(e) => {
                        setSelectedOption(e.target.value)
                        logEvent('change', e)
                      }}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                      className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select an option...</option>
                      <option value="opt1">Option 1</option>
                      <option value="opt2">Option 2</option>
                      <option value="opt3">Option 3</option>
                      <option value="opt4">Option 4</option>
                      <option value="opt5">Option 5</option>
                    </select>
                  </div>
                  <p className="text-sm text-gray-500">Selected: {selectedOption || 'None'}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Multi-Select</CardTitle>
                  <CardDescription>Multiple selection dropdown</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="select-multi">Select Multiple Options</Label>
                    <select
                      id="select-multi"
                      multiple
                      value={multiSelectValues}
                      onChange={(e) => {
                        const values = Array.from(e.target.selectedOptions, option => option.value)
                        setMultiSelectValues(values)
                        logEvent('change', e)
                      }}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                      className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 h-32"
                    >
                      <option value="multi1">Multi Option 1</option>
                      <option value="multi2">Multi Option 2</option>
                      <option value="multi3">Multi Option 3</option>
                      <option value="multi4">Multi Option 4</option>
                      <option value="multi5">Multi Option 5</option>
                    </select>
                  </div>
                  <p className="text-sm text-gray-500">Selected: {multiSelectValues.join(', ') || 'None'}</p>
                  <p className="text-xs text-gray-400">Hold Ctrl/Cmd to select multiple</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Switch Toggle</CardTitle>
                  <CardDescription>Modern toggle switch</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Switch 
                      id="switch-toggle"
                      checked={switchValue}
                      onCheckedChange={(checked) => {
                        setSwitchValue(checked)
                        logEvent('change', new Event('change'))
                      }}
                      onClick={createEventHandler('click')}
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                    />
                    <Label htmlFor="switch-toggle">Enable Feature</Label>
                  </div>
                  <p className="text-sm text-gray-500">Status: {switchValue ? 'Enabled' : 'Disabled'}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Slider Control</CardTitle>
                  <CardDescription>Shadcn Slider component</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Value: {sliderValue[0]}</Label>
                    <Slider
                      value={sliderValue}
                      onValueChange={(value) => {
                        setSliderValue(value)
                        logEvent('change', new Event('change'))
                      }}
                      max={100}
                      step={1}
                      className="mt-2"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg">Datalist</CardTitle>
                  <CardDescription>Input with suggestions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div>
                    <Label htmlFor="datalist-input">Choose a Browser</Label>
                    <input
                      id="datalist-input"
                      list="browsers"
                      placeholder="Type or select..."
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                      onChange={createEventHandler('change')}
                      className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <datalist id="browsers">
                      <option value="Chrome" />
                      <option value="Firefox" />
                      <option value="Safari" />
                      <option value="Edge" />
                      <option value="Opera" />
                    </datalist>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Buttons Tab */}
          <TabsContent value="buttons" className="mt-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Button Types</CardTitle>
                  <CardDescription>Different button types</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button 
                    type="button"
                    onClick={createEventHandler('click')}
                    onDoubleClick={createEventHandler('dblclick')}
                    onMouseDown={createEventHandler('mousedown')}
                    onMouseUp={createEventHandler('mouseup')}
                    onMouseEnter={createEventHandler('mouseenter')}
                    onMouseLeave={createEventHandler('mouseleave')}
                    className="w-full"
                  >
                    Standard Button
                  </Button>
                  <Button 
                    type="submit"
                    onClick={createEventHandler('click')}
                    className="w-full"
                  >
                    Submit Button
                  </Button>
                  <Button 
                    type="reset"
                    onClick={createEventHandler('click')}
                    variant="secondary"
                    className="w-full"
                  >
                    Reset Button
                  </Button>
                  <Button 
                    variant="destructive"
                    onClick={createEventHandler('click')}
                    className="w-full"
                  >
                    Destructive Button
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={createEventHandler('click')}
                    className="w-full"
                  >
                    Outline Button
                  </Button>
                  <Button 
                    variant="ghost"
                    onClick={createEventHandler('click')}
                    className="w-full"
                  >
                    Ghost Button
                  </Button>
                  <Button 
                    variant="link"
                    onClick={createEventHandler('click')}
                    className="w-full"
                  >
                    Link Button
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Mouse Events</CardTitle>
                  <CardDescription>Test mouse interactions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div 
                    className="p-6 bg-blue-100 rounded-lg cursor-pointer text-center select-none"
                    onClick={createEventHandler('click')}
                    onDoubleClick={createEventHandler('dblclick')}
                    onMouseDown={createEventHandler('mousedown')}
                    onMouseUp={createEventHandler('mouseup')}
                    onMouseOver={createEventHandler('mouseover')}
                    onMouseOut={createEventHandler('mouseout')}
                    onMouseMove={createEventHandler('mousemove')}
                    onMouseEnter={createEventHandler('mouseenter')}
                    onMouseLeave={createEventHandler('mouseleave')}
                    onContextMenu={createEventHandler('contextmenu')}
                  >
                    <MousePointer className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                    <p className="font-medium">Mouse Event Area</p>
                    <p className="text-xs text-gray-500 mt-1">Hover, click, right-click</p>
                  </div>
                  <div 
                    className="p-6 bg-green-100 rounded-lg text-center overflow-auto h-24"
                    onWheel={createEventHandler('wheel')}
                    onScroll={createEventHandler('scroll')}
                  >
                    <Scroll className="w-8 h-8 mx-auto mb-2 text-green-600" />
                    <p className="font-medium">Scroll/Wheel Area</p>
                    <p className="text-xs text-gray-500 mt-1">Use mouse wheel here</p>
                    <div className="h-20 mt-2">
                      <p>Scroll content 1</p>
                      <p>Scroll content 2</p>
                      <p>Scroll content 3</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Native Buttons</CardTitle>
                  <CardDescription>HTML button elements</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <button
                    type="button"
                    onClick={createEventHandler('click')}
                    className="w-full px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors"
                  >
                    Native Button
                  </button>
                  <input
                    type="button"
                    value="Input Button"
                    onClick={createEventHandler('click')}
                    className="w-full px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500 cursor-pointer"
                  />
                  <input
                    type="submit"
                    value="Input Submit"
                    onClick={createEventHandler('click')}
                    className="w-full px-4 py-2 bg-green-600 text-white rounded hover:bg-green-500 cursor-pointer"
                  />
                  <input
                    type="reset"
                    value="Input Reset"
                    onClick={createEventHandler('click')}
                    className="w-full px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-500 cursor-pointer"
                  />
                  <input
                    type="image"
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='40'%3E%3Crect fill='%234f46e5' width='100' height='40' rx='4'/%3E%3Ctext x='50' y='25' text-anchor='middle' fill='white' font-size='14'%3EImage Button%3C/text%3E%3C/svg%3E"
                    alt="Image Button"
                    onClick={createEventHandler('click')}
                    className="w-full h-10 cursor-pointer"
                  />
                </CardContent>
              </Card>

              <Card className="md:col-span-2 lg:col-span-3">
                <CardHeader>
                  <CardTitle className="text-lg">Form with Submit/Reset</CardTitle>
                  <CardDescription>Test form submission and reset events</CardDescription>
                </CardHeader>
                <CardContent>
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault()
                      logEvent('submit', e)
                    }}
                    onReset={createEventHandler('reset')}
                    className="flex flex-wrap gap-4 items-end"
                  >
                    <div className="flex-1 min-w-48">
                      <Label htmlFor="form-name">Name</Label>
                      <Input id="form-name" placeholder="Your name" required />
                    </div>
                    <div className="flex-1 min-w-48">
                      <Label htmlFor="form-email">Email</Label>
                      <Input id="form-email" type="email" placeholder="Your email" required />
                    </div>
                    <Button type="submit">Submit Form</Button>
                    <Button type="reset" variant="outline">Reset Form</Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* HTML5 Elements Tab */}
          <TabsContent value="html5" className="mt-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Progress Bar</CardTitle>
                  <CardDescription>Progress indicator</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Progress: {progressValue}%</Label>
                    <Progress value={progressValue} className="mt-2" />
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      onClick={(e) => {
                        setProgressValue(Math.max(0, progressValue - 10))
                        logEvent('click', e)
                      }}
                    >
                      -10%
                    </Button>
                    <Button 
                      size="sm" 
                      onClick={(e) => {
                        setProgressValue(Math.min(100, progressValue + 10))
                        logEvent('click', e)
                      }}
                    >
                      +10%
                    </Button>
                  </div>
                  <div>
                    <Label>Native Progress</Label>
                    <progress 
                      value={progressValue} 
                      max={100}
                      onClick={createEventHandler('click')}
                      className="w-full h-4 mt-1"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Meter</CardTitle>
                  <CardDescription>Gauge measurement</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Disk Usage: {Math.round(meterValue * 100)}%</Label>
                    <meter 
                      value={meterValue}
                      min={0}
                      max={1}
                      low={0.3}
                      high={0.7}
                      optimum={0.5}
                      onClick={createEventHandler('click')}
                      className="w-full h-4 mt-1"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      onClick={(e) => {
                        setMeterValue(Math.max(0, meterValue - 0.1))
                        logEvent('click', e)
                      }}
                    >
                      -10%
                    </Button>
                    <Button 
                      size="sm" 
                      onClick={(e) => {
                        setMeterValue(Math.min(1, meterValue + 0.1))
                        logEvent('click', e)
                      }}
                    >
                      +10%
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Output</CardTitle>
                  <CardDescription>Calculation result</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault()
                      logEvent('submit', e)
                    }}
                    className="flex flex-wrap gap-2 items-center"
                  >
                    <Input 
                      type="number" 
                      id="num1" 
                      placeholder="0" 
                      className="w-24"
                      onChange={(e) => setOutputValue(Number(e.target.value) || 0)}
                    />
                    <span className="text-xl">+</span>
                    <Input 
                      type="number" 
                      id="num2" 
                      placeholder="0" 
                      className="w-24"
                      onChange={(e) => setOutputValue(prev => prev + (Number(e.target.value) || 0))}
                    />
                    <span className="text-xl">=</span>
                    <output 
                      htmlFor="num1 num2"
                      onClick={createEventHandler('click')}
                      className="px-3 py-2 bg-gray-100 rounded min-w-12 text-center"
                    >
                      {outputValue}
                    </output>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Details/Summary</CardTitle>
                  <CardDescription>Expandable content</CardDescription>
                </CardHeader>
                <CardContent>
                  <details 
                    onToggle={createEventHandler('change')}
                    onClick={createEventHandler('click')}
                  >
                    <summary className="cursor-pointer p-2 bg-gray-100 rounded font-medium hover:bg-gray-200">
                      Click to expand
                    </summary>
                    <div className="p-4 mt-2 border rounded">
                      <p>This is the hidden content that appears when you click the summary.</p>
                      <ul className="mt-2 list-disc list-inside text-sm text-gray-600">
                        <li>Item one</li>
                        <li>Item two</li>
                        <li>Item three</li>
                      </ul>
                    </div>
                  </details>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Content Editable</CardTitle>
                  <CardDescription>Editable div element</CardDescription>
                </CardHeader>
                <CardContent>
                  <div
                    contentEditable
                    suppressContentEditableWarning
                    onInput={createEventHandler('input')}
                    onFocus={createEventHandler('focus')}
                    onBlur={createEventHandler('blur')}
                    onPaste={createEventHandler('paste')}
                    className="min-h-24 p-3 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {contentEditableValue}
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Click to edit this content</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Dialog/Modal</CardTitle>
                  <CardDescription>Native dialog element</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button onClick={createEventHandler('click')}>Open Dialog</Button>
                    </DialogTrigger>
                    <DialogContent 
                      onClick={createEventHandler('click')}
                      onFocus={createEventHandler('focus')}
                    >
                      <DialogHeader>
                        <DialogTitle>Dialog Title</DialogTitle>
                        <DialogDescription>
                          This is a dialog component. Click outside or press ESC to close.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="py-4">
                        <Input placeholder="Type something in the dialog..." />
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline">Cancel</Button>
                        <Button>Confirm</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  
                  <Separator />
                  
                  <Button 
                    variant="outline"
                    onClick={(e) => {
                      const dialog = document.getElementById('native-dialog') as HTMLDialogElement
                      dialog.showModal()
                      logEvent('click', e)
                    }}
                  >
                    Open Native Dialog
                  </Button>
                  <dialog 
                    id="native-dialog" 
                    className="p-6 rounded-lg shadow-xl backdrop:bg-black/50"
                    onClick={createEventHandler('click')}
                  >
                    <h3 className="text-lg font-bold mb-2">Native Dialog</h3>
                    <p className="text-gray-600 mb-4">This is a native HTML dialog element.</p>
                    <form method="dialog">
                      <Button type="submit">Close</Button>
                    </form>
                  </dialog>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Interactive Tab */}
          <TabsContent value="interactive" className="mt-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Clickable Images</CardTitle>
                  <CardDescription>Image with click events</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative group">
                    <img
                      src="https://picsum.photos/300/200"
                      alt="Clickable Image"
                      onClick={createEventHandler('click')}
                      onDoubleClick={createEventHandler('dblclick')}
                      onMouseEnter={createEventHandler('mouseenter')}
                      onMouseLeave={createEventHandler('mouseleave')}
                      onLoad={createEventHandler('load')}
                      onError={createEventHandler('error')}
                      className="w-full rounded-lg cursor-pointer transition-transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors rounded-lg flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 text-white font-medium transition-opacity">
                        Click me!
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">Click or double-click the image</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Links</CardTitle>
                  <CardDescription>Various link types</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <a 
                    href="#section1"
                    onClick={createEventHandler('click')}
                    onContextMenu={createEventHandler('contextmenu')}
                    className="block text-blue-600 hover:underline"
                  >
                    Internal Link (#section1)
                  </a>
                  <a 
                    href="https://example.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={createEventHandler('click')}
                    className="block text-blue-600 hover:underline"
                  >
                    External Link (example.com)
                  </a>
                  <a 
                    href="mailto:test@example.com"
                    onClick={createEventHandler('click')}
                    className="block text-blue-600 hover:underline"
                  >
                    Email Link (mailto:)
                  </a>
                  <a 
                    href="tel:+1234567890"
                    onClick={createEventHandler('click')}
                    className="block text-blue-600 hover:underline"
                  >
                    Phone Link (tel:)
                  </a>
                  <a 
                    href="javascript:void(0)"
                    onClick={createEventHandler('click')}
                    className="block text-blue-600 hover:underline"
                  >
                    JavaScript Link
                  </a>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Image Map</CardTitle>
                  <CardDescription>Clickable areas on image</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <img
                      src="https://picsum.photos/seed/map/300/200"
                      alt="Image Map"
                      useMap="#image-map"
                      className="w-full rounded-lg"
                    />
                    <map name="image-map">
                      <area
                        shape="rect"
                        coords="0,0,100,100"
                        href="#top-left"
                        alt="Top Left"
                        onClick={createEventHandler('click')}
                        className="cursor-pointer"
                      />
                      <area
                        shape="rect"
                        coords="100,0,200,100"
                        href="#top-right"
                        alt="Top Right"
                        onClick={createEventHandler('click')}
                      />
                      <area
                        shape="rect"
                        coords="0,100,200,200"
                        href="#bottom"
                        alt="Bottom"
                        onClick={createEventHandler('click')}
                      />
                    </map>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">Click different areas of the image</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Keyboard Events</CardTitle>
                  <CardDescription>Test keyboard interactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div 
                    tabIndex={0}
                    onKeyDown={createEventHandler('keydown')}
                    onKeyUp={createEventHandler('keyup')}
                    onKeyPress={createEventHandler('keypress')}
                    onFocus={createEventHandler('focus')}
                    onBlur={createEventHandler('blur')}
                    className="p-6 bg-gray-100 rounded-lg cursor-pointer focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <Keyboard className="w-8 h-8 mx-auto mb-2 text-gray-600" />
                    <p className="font-medium text-center">Keyboard Event Area</p>
                    <p className="text-xs text-gray-500 text-center mt-1">Click then press keys</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Focus Events</CardTitle>
                  <CardDescription>Focus/blur event testing</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div 
                    className="space-y-2"
                    onFocusIn={createEventHandler('focusin')}
                    onFocusOut={createEventHandler('focusout')}
                  >
                    <Input 
                      placeholder="Focus me..."
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                    />
                    <Input 
                      placeholder="Then focus me..."
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                    />
                    <Input 
                      placeholder="And then me..."
                      onFocus={createEventHandler('focus')}
                      onBlur={createEventHandler('blur')}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Pointer Events</CardTitle>
                  <CardDescription>Pointer API events</CardDescription>
                </CardHeader>
                <CardContent>
                  <div 
                    className="p-6 bg-indigo-100 rounded-lg cursor-pointer select-none"
                    onPointerDown={createEventHandler('pointerdown')}
                    onPointerUp={createEventHandler('pointerup')}
                    onPointerMove={createEventHandler('pointermove')}
                    onPointerOver={createEventHandler('pointerover')}
                    onPointerOut={createEventHandler('pointerout')}
                    onPointerEnter={createEventHandler('pointerenter')}
                    onPointerLeave={createEventHandler('pointerleave')}
                  >
                    <Pointer className="w-8 h-8 mx-auto mb-2 text-indigo-600" />
                    <p className="font-medium text-center">Pointer Event Area</p>
                    <p className="text-xs text-gray-500 text-center mt-1">Touch or mouse interaction</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Media Tab */}
          <TabsContent value="media" className="mt-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Video Player</CardTitle>
                  <CardDescription>HTML5 video with events</CardDescription>
                </CardHeader>
                <CardContent>
                  <video
                    controls
                    width="100%"
                    onPlay={createEventHandler('play')}
                    onPause={createEventHandler('pause')}
                    onEnded={createEventHandler('ended')}
                    onVolumeChange={createEventHandler('volumechange')}
                    onClick={createEventHandler('click')}
                    onDoubleClick={createEventHandler('dblclick')}
                    onLoadStart={createEventHandler('load')}
                    onError={createEventHandler('error')}
                    className="rounded-lg bg-black"
                    poster="https://picsum.photos/seed/video/640/360"
                  >
                    <source 
                      src="https://www.w3schools.com/html/mov_bbb.mp4" 
                      type="video/mp4" 
                    />
                    Your browser does not support video.
                  </video>
                  <p className="text-xs text-gray-400 mt-2">Play, pause, change volume</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Audio Player</CardTitle>
                  <CardDescription>HTML5 audio with events</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-gray-100 rounded-lg">
                    <audio
                      controls
                      onPlay={createEventHandler('play')}
                      onPause={createEventHandler('pause')}
                      onEnded={createEventHandler('ended')}
                      onVolumeChange={createEventHandler('volumechange')}
                      className="w-full"
                    >
                      <source 
                        src="https://www.w3schools.com/html/horse.mp3" 
                        type="audio/mpeg" 
                      />
                      Your browser does not support audio.
                    </audio>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">Play, pause, change volume</p>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg">Animation Events</CardTitle>
                  <CardDescription>CSS Animation and Transition events</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium mb-2">CSS Animation</p>
                      <div
                        onAnimationStart={createEventHandler('animationstart')}
                        onAnimationEnd={createEventHandler('animationend')}
                        className="w-20 h-20 bg-gradient-to-r from-pink-500 to-orange-500 rounded-lg animate-bounce"
                        style={{ animationDuration: '1s' }}
                      />
                      <Button 
                        size="sm" 
                        className="mt-2"
                        onClick={(e) => {
                          const el = e.target.previousElementSibling as HTMLElement
                          el.style.animation = 'none'
                          void el.offsetHeight // Trigger reflow
                          el.style.animation = ''
                          logEvent('click', e)
                        }}
                      >
                        Restart Animation
                      </Button>
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-2">CSS Transition</p>
                      <div
                        onTransitionEnd={createEventHandler('transitionend')}
                        className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg transition-all duration-500 hover:scale-150 hover:rotate-45 cursor-pointer"
                      />
                      <p className="text-xs text-gray-400 mt-2">Hover to see transition</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Drag & Drop Tab */}
          <TabsContent value="drag-drop" className="mt-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Draggable Items</CardTitle>
                  <CardDescription>Items that can be dragged</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {['Item A', 'Item B', 'Item C'].map((item) => (
                      <div
                        key={item}
                        draggable
                        onDrag={(e) => logEvent('drag', e)}
                        onDragStart={(e) => {
                          setDraggedItem(item)
                          logEvent('dragstart', e)
                        }}
                        onDragEnd={(e) => {
                          setDraggedItem(null)
                          logEvent('dragend', e)
                        }}
                        className="p-4 bg-cyan-100 rounded-lg cursor-move hover:bg-cyan-200 transition-colors select-none"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 mt-2">Drag items to the drop zone</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Drop Zone</CardTitle>
                  <CardDescription>Area to receive dropped items</CardDescription>
                </CardHeader>
                <CardContent>
                  <div
                    onDragOver={(e) => {
                      e.preventDefault()
                      logEvent('dragover', e)
                    }}
                    onDragEnter={createEventHandler('dragenter')}
                    onDragLeave={createEventHandler('dragleave')}
                    onDrop={(e) => {
                      e.preventDefault()
                      logEvent('drop', e)
                    }}
                    className="min-h-48 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center p-4 hover:border-blue-400 hover:bg-blue-50 transition-colors"
                  >
                    <div className="text-center">
                      <Move className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                      <p className="font-medium text-gray-600">
                        {draggedItem ? `Ready to drop: ${draggedItem}` : 'Drop items here'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg">Clipboard Events</CardTitle>
                  <CardDescription>Copy, cut, paste operations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="clipboard-source">Source Text (Select and Copy/Cut)</Label>
                      <Input
                        id="clipboard-source"
                        defaultValue="Select this text and copy or cut it"
                        onCopy={createEventHandler('copy')}
                        onCut={createEventHandler('cut')}
                        onSelect={createEventHandler('select')}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="clipboard-target">Target Field (Paste here)</Label>
                      <Input
                        id="clipboard-target"
                        placeholder="Paste text here..."
                        onPaste={createEventHandler('paste')}
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">Try copy, cut, and paste operations</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Event Demo Tab */}
          <TabsContent value="events" className="mt-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Touch Events</CardTitle>
                  <CardDescription>Mobile touch interactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div 
                    className="p-8 bg-pink-100 rounded-lg cursor-pointer select-none"
                    onTouchStart={createEventHandler('touchstart')}
                    onTouchEnd={createEventHandler('touchend')}
                    onTouchMove={createEventHandler('touchmove')}
                    onTouchCancel={createEventHandler('touchcancel')}
                  >
                    <Hand className="w-12 h-12 mx-auto mb-2 text-pink-600" />
                    <p className="font-medium text-center">Touch Area</p>
                    <p className="text-xs text-gray-500 text-center mt-1">
                      Touch on mobile devices
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Form Validation</CardTitle>
                  <CardDescription>Invalid event testing</CardDescription>
                </CardHeader>
                <CardContent>
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault()
                      logEvent('submit', e)
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <Label htmlFor="required-field">Required Field</Label>
                      <Input
                        id="required-field"
                        required
                        placeholder="Cannot be empty"
                        onInvalid={createEventHandler('invalid')}
                        onChange={createEventHandler('change')}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email-field">Email Field</Label>
                      <Input
                        id="email-field"
                        type="email"
                        required
                        placeholder="Must be valid email"
                        onInvalid={createEventHandler('invalid')}
                        className="mt-1"
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      Submit (triggers validation)
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Scroll Container</CardTitle>
                  <CardDescription>Scroll event testing</CardDescription>
                </CardHeader>
                <CardContent>
                  <div 
                    className="h-40 overflow-auto bg-gray-100 rounded-lg"
                    onScroll={createEventHandler('scroll')}
                  >
                    <div className="p-4 space-y-4">
                      {[...Array(10)].map((_, i) => (
                        <div key={i} className="p-3 bg-white rounded shadow-sm">
                          Scroll Item {i + 1}
                        </div>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">Scroll inside this container</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Resize Observer</CardTitle>
                  <CardDescription>Window resize events</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-gray-100 rounded-lg text-center">
                    <p className="font-medium">Window Size</p>
                    <p className="text-2xl font-bold text-blue-600 mt-2">
                      {typeof window !== 'undefined' ? window.innerWidth : 0} x {typeof window !== 'undefined' ? window.innerHeight : 0}
                    </p>
                    <p className="text-xs text-gray-400 mt-2">Resize the browser window</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Context Menu</CardTitle>
                  <CardDescription>Right-click testing</CardDescription>
                </CardHeader>
                <CardContent>
                  <div 
                    className="p-8 bg-orange-100 rounded-lg cursor-pointer"
                    onContextMenu={(e) => {
                      e.preventDefault()
                      logEvent('contextmenu', e)
                    }}
                  >
                    <AlertCircle className="w-12 h-12 mx-auto mb-2 text-orange-600" />
                    <p className="font-medium text-center">Right-click here</p>
                    <p className="text-xs text-gray-500 text-center mt-1">
                      Context menu prevented
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Event Categories</CardTitle>
                  <CardDescription>Color-coded event types</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {Object.entries(EVENT_CATEGORIES).map(([key, value]) => (
                      <div 
                        key={key}
                        className={`p-2 rounded border ${value.bgColor} flex items-center gap-1`}
                      >
                        {value.icon}
                        <span className={`capitalize ${value.color}`}>{key}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Hidden sections for internal links */}
        <div id="section1" className="p-8 bg-blue-50 rounded-lg">
          <h2 className="text-xl font-bold">Section 1</h2>
          <p className="text-gray-600">You navigated to Section 1 via internal link.</p>
        </div>
      </main>

      {/* Event Logger Panel */}
      <div 
        className={`fixed bg-white shadow-2xl border-t transition-all duration-300 ${
          isLoggerExpanded 
            ? 'inset-x-0 bottom-0 h-[80vh]' 
            : isLoggerMinimized 
              ? 'bottom-0 right-4 w-80 h-12' 
              : 'inset-x-4 bottom-0 h-72'
        }`}
      >
        {/* Logger Header */}
        <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-b">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-gray-900">Event Logger</h3>
            <Badge variant="secondary">{eventLogs.length} events</Badge>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={clearLogs}
              className="h-8"
            >
              <Trash2 className="w-4 h-4 mr-1" />
              Clear
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsLoggerMinimized(!isLoggerMinimized)}
              className="h-8"
            >
              {isLoggerMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
            </Button>
            {!isLoggerMinimized && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsLoggerExpanded(!isLoggerExpanded)}
                className="h-8"
              >
                {isLoggerExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </Button>
            )}
          </div>
        </div>

        {/* Logger Content */}
        {!isLoggerMinimized && (
          <ScrollArea className="h-[calc(100%-48px)]">
            <div ref={logContainerRef} className="p-2 space-y-1">
              {eventLogs.length === 0 ? (
                <div className="text-center text-gray-400 py-8">
                  No events logged yet. Interact with the elements above.
                </div>
              ) : (
                eventLogs.map((log) => {
                  const categoryInfo = getCategoryInfo(log.category)
                  return (
                    <div
                      key={log.id}
                      className={`p-2 rounded border text-sm ${categoryInfo.bgColor}`}
                    >
                      <div className="flex items-start gap-2">
                        <div className={`mt-0.5 ${categoryInfo.color}`}>
                          {categoryInfo.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge variant="outline" className={`font-mono text-xs ${categoryInfo.color}`}>
                              {log.type}
                            </Badge>
                            <span className="text-gray-500 text-xs truncate">
                              {log.target}
                            </span>
                            <span className="text-gray-400 text-xs ml-auto">
                              {log.timestamp.toLocaleTimeString()}
                            </span>
                          </div>
                          {Object.keys(log.data).length > 0 && (
                            <div className="mt-1 text-xs text-gray-600 font-mono bg-white/50 p-1 rounded overflow-x-auto">
                              {JSON.stringify(log.data, null, 0)}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </ScrollArea>
        )}
      </div>

      {/* Window resize listener */}
      <div 
        className="fixed inset-0 pointer-events-none"
        onResize={createEventHandler('resize')}
      />
    </div>
  )
}
