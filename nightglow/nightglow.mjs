//region block: polyfills
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
if (typeof Math.hypot === 'undefined') {
  Math.hypot = function () {
    var y = 0;
    var length = arguments.length;
    for (var i = 0; i < length; i++) {
      if (arguments[i] === Infinity || arguments[i] === -Infinity) {
        return Infinity;
      }
      y += arguments[i] * arguments[i];
    }
    return Math.sqrt(y);
  };
}
if (typeof Math.sign === 'undefined') {
  Math.sign = function (x) {
    x = +x; // convert to a number
    if (x === 0 || isNaN(x)) {
      return Number(x);
    }
    return x > 0 ? 1 : -1;
  };
}
//endregion
//region block: imports
var imul_0 = Math.imul;
var isView = ArrayBuffer.isView;
var clz32 = Math.clz32;
var hypot = Math.hypot;
var sign = Math.sign;
//endregion
//region block: pre-declaration
initMetadataForInterface(CharSequence, 'CharSequence');
initMetadataForInterface(Comparable, 'Comparable');
initMetadataForClass(Number_0, 'Number');
initMetadataForClass(asSequence$$inlined$Sequence$1);
initMetadataForClass(asIterable$$inlined$Iterable$1);
initMetadataForClass(Char, 'Char', VOID, VOID, [Comparable]);
initMetadataForInterface(Collection, 'Collection');
initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
initMetadataForInterface(Entry, 'Entry');
initMetadataForInterface(KtMap, 'Map');
initMetadataForInterface(MutableIterable, 'MutableIterable');
initMetadataForCompanion(Companion);
initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
initMetadataForCompanion(Companion_0);
initMetadataForClass(Long, 'Long', VOID, Number_0, [Comparable]);
initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
initMetadataForObject(Digit, 'Digit');
initMetadataForInterface(Comparator, 'Comparator');
initMetadataForObject(Unit, 'Unit');
initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [MutableIterable, Collection]);
initMetadataForClass(IteratorImpl, 'IteratorImpl');
initMetadataForClass(ListIteratorImpl, 'ListIteratorImpl', VOID, IteratorImpl);
initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [Collection, KtList, MutableIterable]);
initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [KtMap]);
initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [Collection, MutableIterable, KtSet]);
initMetadataForCompanion(Companion_1);
initMetadataForInterface(RandomAccess, 'RandomAccess');
initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [Collection, KtList, MutableIterable, RandomAccess]);
initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [KtMap]);
initMetadataForClass(HashMapKeys, 'HashMapKeys', VOID, AbstractMutableSet, [Collection, MutableIterable, KtSet]);
initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [Collection, MutableIterable, KtSet]);
initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
initMetadataForClass(HashMapKeysDefault$iterator$1);
initMetadataForClass(HashMapKeysDefault, 'HashMapKeysDefault', VOID, AbstractMutableSet);
initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [Collection, MutableIterable, KtSet]);
initMetadataForCompanion(Companion_2);
initMetadataForClass(Itr, 'Itr');
initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
function containsAllEntries(m) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(m, Collection)) {
      tmp = m.o();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = m.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var entry = element;
      var tmp_0;
      if (!(entry == null) ? isInterface(entry, Entry) : false) {
        tmp_0 = this.o5(entry);
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
}
initMetadataForInterface(InternalMap, 'InternalMap');
initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap_init_$Create$, HashMap, [KtMap]);
initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet_init_$Create$, HashSet, [Collection, MutableIterable, KtSet]);
initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
initMetadataForClass(UninitializedPropertyAccessException, 'UninitializedPropertyAccessException', UninitializedPropertyAccessException_init_$Create$, RuntimeException);
initMetadataForClass(NumberFormatException, 'NumberFormatException', NumberFormatException_init_$Create$, IllegalArgumentException);
initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
initMetadataForClass(KClassImpl, 'KClassImpl');
initMetadataForClass(PrimitiveKClassImpl, 'PrimitiveKClassImpl', VOID, KClassImpl);
initMetadataForObject(NothingKClassImpl, 'NothingKClassImpl', VOID, KClassImpl);
initMetadataForInterface(KProperty1, 'KProperty1');
initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
initMetadataForCompanion(Companion_3);
initMetadataForClass(Regex, 'Regex');
initMetadataForClass(MatchGroup, 'MatchGroup');
initMetadataForClass(findNext$1$groups$1, VOID, VOID, AbstractCollection, [Collection]);
initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [KtList]);
initMetadataForClass(findNext$1$groupValues$1, VOID, VOID, AbstractList);
function get_destructured() {
  return new Destructured(this);
}
initMetadataForInterface(MatchResult, 'MatchResult');
initMetadataForClass(findNext$1, VOID, VOID, VOID, [MatchResult]);
initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
initMetadataForClass(ListIteratorImpl_0, 'ListIteratorImpl', VOID, IteratorImpl_0);
initMetadataForCompanion(Companion_4);
initMetadataForCompanion(Companion_5);
initMetadataForCompanion(Companion_6);
initMetadataForCompanion(Companion_7);
initMetadataForClass(ArrayDeque, 'ArrayDeque', ArrayDeque_init_$Create$, AbstractMutableList);
initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
initMetadataForObject(EmptyIterator, 'EmptyIterator');
initMetadataForObject(EmptyMap, 'EmptyMap', VOID, VOID, [KtMap]);
initMetadataForClass(IntIterator, 'IntIterator');
initMetadataForClass(TransformingSequence$iterator$1);
initMetadataForClass(TransformingSequence, 'TransformingSequence');
initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
initMetadataForClass(Random, 'Random');
initMetadataForObject(Default, 'Default', VOID, Random);
initMetadataForCompanion(Companion_8);
initMetadataForClass(XorWowRandom, 'XorWowRandom', VOID, Random);
initMetadataForCompanion(Companion_9);
initMetadataForClass(IntProgression, 'IntProgression');
function isEmpty() {
  return compareTo(this.s(), this.r()) > 0;
}
initMetadataForInterface(ClosedRange, 'ClosedRange');
initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression, [ClosedRange]);
initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
initMetadataForCompanion(Companion_10);
function isEmpty_0() {
  return !this.x(this.s(), this.r());
}
initMetadataForInterface(ClosedFloatingPointRange, 'ClosedFloatingPointRange', VOID, VOID, [ClosedRange]);
initMetadataForClass(DelimitedRangesSequence$iterator$1);
initMetadataForClass(DelimitedRangesSequence, 'DelimitedRangesSequence');
initMetadataForObject(State, 'State');
initMetadataForClass(LinesIterator, 'LinesIterator');
initMetadataForClass(lineSequence$$inlined$Sequence$1);
initMetadataForClass(Destructured, 'Destructured');
initMetadataForClass(UnsafeLazyImpl, 'UnsafeLazyImpl');
initMetadataForObject(UNINITIALIZED_VALUE, 'UNINITIALIZED_VALUE');
initMetadataForClass(Pair, 'Pair');
initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(Pen, 'Pen', Pen);
initMetadataForClass(BaseScenes, 'BaseScenes', BaseScenes, Pen);
initMetadataForClass(LiveScenes, 'LiveScenes', LiveScenes, BaseScenes);
initMetadataForClass(PlayScenes, 'PlayScenes', PlayScenes, LiveScenes);
initMetadataForClass(DayScenes, 'DayScenes', DayScenes, PlayScenes);
initMetadataForClass(RetroScenes, 'RetroScenes', RetroScenes, DayScenes);
initMetadataForClass(AppScenes, 'AppScenes', VOID, RetroScenes);
initMetadataForCompanion(Companion_11);
initMetadataForClass(Clock, 'Clock');
initMetadataForClass(Tower, 'Tower');
initMetadataForClass(Look, 'Look', Look);
initMetadataForClass(Twig, 'Twig');
initMetadataForCompanion(Companion_12);
initMetadataForClass(Card, 'Card');
initMetadataForClass(SceneSet, 'SceneSet', VOID, AppScenes);
initMetadataForClass(Button, 'Button');
initMetadataForCompanion(Companion_13);
initMetadataForClass(Painter, 'Painter');
initMetadataForClass(Bit, 'Bit');
initMetadataForClass(Koi, 'Koi');
initMetadataForClass(Ring, 'Ring');
initMetadataForClass(Bub, 'Bub');
initMetadataForClass(Star, 'Star');
initMetadataForClass(Lamp, 'Lamp');
initMetadataForClass(Marble, 'Marble');
initMetadataForClass(Power, 'Power');
initMetadataForClass(Prefs, 'Prefs');
initMetadataForClass(Mover, 'Mover');
initMetadataForClass(Info, 'Info');
initMetadataForClass(MyApp, 'MyApp');
initMetadataForObject(Scenes, 'Scenes');
initMetadataForClass(Dot, 'Dot');
initMetadataForCompanion(Companion_14);
initMetadataForClass(Planet, 'Planet');
initMetadataForClass(sam$kotlin_Comparator$0_2, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForObject(Color, 'Color');
initMetadataForClass(Point, 'Point', Point);
initMetadataForClass(PointF, 'PointF', PointF);
initMetadataForClass(RectF, 'RectF', RectF);
initMetadataForClass(TileMode, 'TileMode', VOID, Enum);
initMetadataForClass(Shader, 'Shader');
initMetadataForClass(LinearGradient, 'LinearGradient', VOID, Shader);
initMetadataForClass(RadialGradient, 'RadialGradient', VOID, Shader);
initMetadataForClass(Mode, 'Mode', VOID, Enum);
initMetadataForClass(PorterDuffColorFilter, 'PorterDuffColorFilter');
initMetadataForClass(BlendMode, 'BlendMode', VOID, Enum);
initMetadataForCompanion(Companion_15);
initMetadataForClass(Typeface, 'Typeface');
initMetadataForClass(Style, 'Style', VOID, Enum);
initMetadataForClass(Cap, 'Cap', VOID, Enum);
initMetadataForClass(Join, 'Join', VOID, Enum);
initMetadataForClass(Align, 'Align', VOID, Enum);
initMetadataForCompanion(Companion_16);
initMetadataForClass(Paint, 'Paint', Paint);
initMetadataForClass(Direction, 'Direction', VOID, Enum);
initMetadataForClass(Path, 'Path', Path);
initMetadataForClass(Matrix, 'Matrix', Matrix);
initMetadataForClass(Config, 'Config', VOID, Enum);
initMetadataForClass(Copy, 'Copy');
initMetadataForCompanion(Companion_17);
initMetadataForClass(Bitmap, 'Bitmap');
initMetadataForObject(BitmapFactory, 'BitmapFactory');
initMetadataForClass(Canvas, 'Canvas');
initMetadataForCompanion(Companion_18);
initMetadataForClass(Random_1, 'Random', Random_1);
initMetadataForCompanion(Companion_19);
initMetadataForClass(Locale, 'Locale');
initMetadataForClass(Date_0, 'Date', Date_0);
initMetadataForCompanion(Companion_20);
initMetadataForClass(Calendar, 'Calendar');
initMetadataForCompanion(Companion_21);
initMetadataForClass(LocalDate, 'LocalDate');
initMetadataForObject(SystemClock, 'SystemClock');
initMetadataForClass(Raw, 'Raw');
initMetadataForClass(Resources, 'Resources', Resources);
initMetadataForClass(Editor, 'Editor');
initMetadataForCompanion(Companion_22);
initMetadataForClass(SharedPreferences, 'SharedPreferences');
initMetadataForClass(IntentFilter, 'IntentFilter');
initMetadataForCompanion(Companion_23);
initMetadataForClass(Intent, 'Intent');
initMetadataForCompanion(Companion_24);
initMetadataForClass(Context, 'Context', Context);
initMetadataForClass(Time, 'Time', Time);
initMetadataForObject(DateFormat, 'DateFormat');
initMetadataForCompanion(Companion_25);
initMetadataForClass(Show, 'Show');
initMetadataForObject(System, 'System');
initMetadataForObject(Math_0, 'Math');
initMetadataForObject(NotifService, 'NotifService');
initMetadataForObject(Phone, 'Phone');
initMetadataForClass(Now, 'Now');
initMetadataForObject(Weather, 'Weather');
initMetadataForClass(Stored, 'Stored');
initMetadataForObject(Pictures, 'Pictures');
initMetadataForClass(VideoFeed, 'VideoFeed');
//endregion
function CharSequence() {
}
function Comparable() {
}
function Number_0() {
}
function throwUninitializedPropertyAccessException(name) {
  throw UninitializedPropertyAccessException_init_$Create$_0('lateinit property ' + name + ' has not been initialized');
}
function get_indices(_this__u8e3s4) {
  return new IntRange(0, get_lastIndex(_this__u8e3s4));
}
function get_indices_0(_this__u8e3s4) {
  return new IntRange(0, get_lastIndex_0(_this__u8e3s4));
}
function get_indices_1(_this__u8e3s4) {
  return new IntRange(0, get_lastIndex_1(_this__u8e3s4));
}
function filterNotNull(_this__u8e3s4) {
  return filterNotNullTo(_this__u8e3s4, ArrayList_init_$Create$());
}
function single(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.length) {
    case 0:
      throw NoSuchElementException_init_$Create$_0('Array is empty.');
    case 1:
      tmp = _this__u8e3s4[0];
      break;
    default:
      throw IllegalArgumentException_init_$Create$_0('Array has more than one element.');
  }
  return tmp;
}
function indexOf(_this__u8e3s4, element) {
  if (element == null) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (_this__u8e3s4[index] == null) {
          return index;
        }
      }
       while (inductionVariable <= last);
  } else {
    var inductionVariable_0 = 0;
    var last_0 = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (equals(element, _this__u8e3s4[index_0])) {
          return index_0;
        }
      }
       while (inductionVariable_0 <= last_0);
  }
  return -1;
}
function get_lastIndex(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
}
function get_lastIndex_0(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
}
function get_lastIndex_1(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
}
function filterNotNullTo(_this__u8e3s4, destination) {
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  while (inductionVariable < last) {
    var element = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    if (!(element == null)) {
      destination.e(element);
    }
  }
  return destination;
}
function toSet(_this__u8e3s4) {
  switch (_this__u8e3s4.length) {
    case 0:
      return emptySet();
    case 1:
      return setOf(_this__u8e3s4[0]);
    default:
      return toCollection(_this__u8e3s4, LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.length)));
  }
}
function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
}
function toCollection(_this__u8e3s4, destination) {
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  while (inductionVariable < last) {
    var item = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    destination.e(item);
  }
  return destination;
}
function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  buffer.f(prefix);
  var count = 0;
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  $l$loop: while (inductionVariable < last) {
    var element = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    count = count + 1 | 0;
    if (count > 1) {
      buffer.f(separator);
    }
    if (limit < 0 || count <= limit) {
      appendElement(buffer, element, transform);
    } else
      break $l$loop;
  }
  if (limit >= 0 && count > limit) {
    buffer.f(truncated);
  }
  buffer.f(postfix);
  return buffer;
}
function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
}
function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  buffer.f(prefix);
  var count = 0;
  var _iterator__ex2g4s = _this__u8e3s4.g();
  $l$loop: while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    count = count + 1 | 0;
    if (count > 1) {
      buffer.f(separator);
    }
    if (limit < 0 || count <= limit) {
      appendElement(buffer, element, transform);
    } else
      break $l$loop;
  }
  if (limit >= 0 && count > limit) {
    buffer.f(truncated);
  }
  buffer.f(postfix);
  return buffer;
}
function take(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  if (n === 0)
    return emptyList();
  if (isInterface(_this__u8e3s4, Collection)) {
    if (n >= _this__u8e3s4.j())
      return toList(_this__u8e3s4);
    if (n === 1)
      return listOf(first(_this__u8e3s4));
  }
  var count = 0;
  var list = ArrayList_init_$Create$_0(n);
  var _iterator__ex2g4s = _this__u8e3s4.g();
  $l$loop: while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    list.e(item);
    count = count + 1 | 0;
    if (count === n)
      break $l$loop;
  }
  return optimizeReadOnlyList(list);
}
function getOrNull(_this__u8e3s4, index) {
  return (0 <= index ? index < _this__u8e3s4.j() : false) ? _this__u8e3s4.n(index) : null;
}
function last(_this__u8e3s4) {
  if (_this__u8e3s4.o())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.n(get_lastIndex_2(_this__u8e3s4));
}
function lastOrNull(_this__u8e3s4) {
  return _this__u8e3s4.o() ? null : _this__u8e3s4.n(_this__u8e3s4.j() - 1 | 0);
}
function toFloatArray(_this__u8e3s4) {
  var result = new Float32Array(_this__u8e3s4.j());
  var index = 0;
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    result[_unary__edvuaz] = element;
  }
  return result;
}
function first(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return first_0(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    return iterator.i();
  }
}
function distinct(_this__u8e3s4) {
  return toList(toMutableSet(_this__u8e3s4));
}
function sortedWith(_this__u8e3s4, comparator) {
  if (isInterface(_this__u8e3s4, Collection)) {
    if (_this__u8e3s4.j() <= 1)
      return toList(_this__u8e3s4);
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp = copyToArray(_this__u8e3s4);
    // Inline function 'kotlin.apply' call
    var this_0 = isArray(tmp) ? tmp : THROW_CCE();
    sortWith(this_0, comparator);
    return asList(this_0);
  }
  // Inline function 'kotlin.apply' call
  var this_1 = toMutableList(_this__u8e3s4);
  sortWith_0(this_1, comparator);
  return this_1;
}
function toList(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.j()) {
      case 0:
        tmp = emptyList();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.n(0);
        } else {
          tmp_0 = _this__u8e3s4.g().i();
        }

        tmp = listOf(tmp_0);
        break;
      default:
        tmp = toMutableList_0(_this__u8e3s4);
        break;
    }
    return tmp;
  }
  return optimizeReadOnlyList(toMutableList(_this__u8e3s4));
}
function first_0(_this__u8e3s4) {
  if (_this__u8e3s4.o())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.n(0);
}
function toMutableSet(_this__u8e3s4) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = LinkedHashSet_init_$Create$_0(_this__u8e3s4);
  } else {
    tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$());
  }
  return tmp;
}
function toMutableList(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection))
    return toMutableList_0(_this__u8e3s4);
  return toCollection_0(_this__u8e3s4, ArrayList_init_$Create$());
}
function toMutableList_0(_this__u8e3s4) {
  return ArrayList_init_$Create$_1(_this__u8e3s4);
}
function toCollection_0(_this__u8e3s4, destination) {
  var _iterator__ex2g4s = _this__u8e3s4.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    destination.e(item);
  }
  return destination;
}
function single_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return single_1(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    var single = iterator.i();
    if (iterator.h())
      throw IllegalArgumentException_init_$Create$_0('Collection has more than one element.');
    return single;
  }
}
function toSet_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.j()) {
      case 0:
        tmp = emptySet();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.n(0);
        } else {
          tmp_0 = _this__u8e3s4.g().i();
        }

        tmp = setOf(tmp_0);
        break;
      default:
        tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.j())));
        break;
    }
    return tmp;
  }
  return optimizeReadOnlySet(toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$()));
}
function asSequence(_this__u8e3s4) {
  // Inline function 'kotlin.sequences.Sequence' call
  return new asSequence$$inlined$Sequence$1(_this__u8e3s4);
}
function single_1(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.j()) {
    case 0:
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    case 1:
      tmp = _this__u8e3s4.n(0);
      break;
    default:
      throw IllegalArgumentException_init_$Create$_0('List has more than one element.');
  }
  return tmp;
}
function asSequence$$inlined$Sequence$1($this_asSequence) {
  this.p_1 = $this_asSequence;
}
protoOf(asSequence$$inlined$Sequence$1).g = function () {
  return this.p_1.g();
};
function until(_this__u8e3s4, to) {
  if (to <= -2147483648)
    return Companion_getInstance_9().q_1;
  return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
}
function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
  if (minimumValue > maximumValue)
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
  if (_this__u8e3s4 < minimumValue)
    return minimumValue;
  if (_this__u8e3s4 > maximumValue)
    return maximumValue;
  return _this__u8e3s4;
}
function coerceIn_0(_this__u8e3s4, range) {
  if (isInterface(range, ClosedFloatingPointRange)) {
    return coerceIn_3(_this__u8e3s4, range);
  }
  if (range.o())
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: ' + toString_1(range) + '.');
  return _this__u8e3s4 < range.s() ? range.s() : _this__u8e3s4 > range.r() ? range.r() : _this__u8e3s4;
}
function coerceIn_1(_this__u8e3s4, minimumValue, maximumValue) {
  if (minimumValue > maximumValue)
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
  if (_this__u8e3s4 < minimumValue)
    return minimumValue;
  if (_this__u8e3s4 > maximumValue)
    return maximumValue;
  return _this__u8e3s4;
}
function step(_this__u8e3s4, step) {
  checkStepIsPositive(step > 0, step);
  return Companion_instance_10.w(_this__u8e3s4.t_1, _this__u8e3s4.u_1, _this__u8e3s4.v_1 > 0 ? step : -step | 0);
}
function coerceAtMost(_this__u8e3s4, maximumValue) {
  return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
}
function downTo(_this__u8e3s4, to) {
  return Companion_instance_10.w(_this__u8e3s4, to, -1);
}
function coerceAtLeast(_this__u8e3s4, minimumValue) {
  return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
}
function coerceAtLeast_0(_this__u8e3s4, minimumValue) {
  return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
}
function coerceIn_2(_this__u8e3s4, minimumValue, maximumValue) {
  if (minimumValue > maximumValue)
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
  if (_this__u8e3s4 < minimumValue)
    return minimumValue;
  if (_this__u8e3s4 > maximumValue)
    return maximumValue;
  return _this__u8e3s4;
}
function coerceAtMost_0(_this__u8e3s4, maximumValue) {
  return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
}
function coerceIn_3(_this__u8e3s4, range) {
  if (range.o())
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: ' + toString_1(range) + '.');
  return range.x(_this__u8e3s4, range.s()) && !range.x(range.s(), _this__u8e3s4) ? range.s() : range.x(range.r(), _this__u8e3s4) && !range.x(_this__u8e3s4, range.r()) ? range.r() : _this__u8e3s4;
}
function asIterable(_this__u8e3s4) {
  // Inline function 'kotlin.collections.Iterable' call
  return new asIterable$$inlined$Iterable$1(_this__u8e3s4);
}
function toList_0(_this__u8e3s4) {
  var it = _this__u8e3s4.g();
  if (!it.h())
    return emptyList();
  var element = it.i();
  if (!it.h())
    return listOf(element);
  var dst = ArrayList_init_$Create$();
  dst.e(element);
  while (it.h()) {
    dst.e(it.i());
  }
  return dst;
}
function map(_this__u8e3s4, transform) {
  return new TransformingSequence(_this__u8e3s4, transform);
}
function asIterable$$inlined$Iterable$1($this_asIterable) {
  this.y_1 = $this_asIterable;
}
protoOf(asIterable$$inlined$Iterable$1).g = function () {
  return this.y_1.g();
};
function take_0(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested character count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return substring(_this__u8e3s4, 0, coerceAtMost_0(n, _this__u8e3s4.length));
}
function _Char___init__impl__6a9atx(value) {
  return value;
}
function _get_value__a43j40($this) {
  return $this;
}
function Char__compareTo_impl_ypi4mb($this, other) {
  return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
}
function Char__minus_impl_a2frrh($this, other) {
  return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
}
function Char__toInt_impl_vasixd($this) {
  return _get_value__a43j40($this);
}
function toString($this) {
  // Inline function 'kotlin.js.unsafeCast' call
  return String.fromCharCode(_get_value__a43j40($this));
}
function Char() {
}
function KtList() {
}
function Collection() {
}
function KtSet() {
}
function Entry() {
}
function KtMap() {
}
function MutableIterable() {
}
function Companion() {
}
var Companion_instance;
function Companion_getInstance() {
  return Companion_instance;
}
function Enum(name, ordinal) {
  this.h1_1 = name;
  this.i1_1 = ordinal;
}
protoOf(Enum).j1 = function (other) {
  return compareTo(this.i1_1, other.i1_1);
};
protoOf(Enum).d = function (other) {
  return this.j1(other instanceof Enum ? other : THROW_CCE());
};
protoOf(Enum).equals = function (other) {
  return this === other;
};
protoOf(Enum).hashCode = function () {
  return identityHashCode(this);
};
protoOf(Enum).toString = function () {
  return this.h1_1;
};
function toString_0(_this__u8e3s4) {
  var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
  return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
}
function Companion_0() {
  Companion_instance_0 = this;
  this.k1_1 = new Long(0, -2147483648);
  this.l1_1 = new Long(-1, 2147483647);
  this.m1_1 = 8;
  this.n1_1 = 64;
}
var Companion_instance_0;
function Companion_getInstance_0() {
  if (Companion_instance_0 == null)
    new Companion_0();
  return Companion_instance_0;
}
function Long(low, high) {
  Companion_getInstance_0();
  Number_0.call(this);
  this.o1_1 = low;
  this.p1_1 = high;
}
protoOf(Long).q1 = function (other) {
  return compare(this, other);
};
protoOf(Long).d = function (other) {
  return this.q1(other instanceof Long ? other : THROW_CCE());
};
protoOf(Long).toString = function () {
  return toStringImpl(this, 10);
};
protoOf(Long).equals = function (other) {
  var tmp;
  if (other instanceof Long) {
    tmp = equalsLong(this, other);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Long).hashCode = function () {
  return hashCode(this);
};
protoOf(Long).valueOf = function () {
  return toNumber(this);
};
function abs(_this__u8e3s4) {
  var tmp;
  // Inline function 'kotlin.js.internal.isNegative' call
  if (_this__u8e3s4 < 0) {
    // Inline function 'kotlin.js.internal.unaryMinus' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = -_this__u8e3s4;
  } else {
    tmp = _this__u8e3s4;
  }
  return tmp;
}
function FunctionAdapter() {
}
function booleanArray(size) {
  var tmp0 = 'BooleanArray';
  // Inline function 'withType' call
  var array = fillArrayVal(Array(size), false);
  array.$type$ = tmp0;
  // Inline function 'kotlin.js.unsafeCast' call
  return array;
}
function fillArrayVal(array, initValue) {
  var inductionVariable = 0;
  var last = array.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      array[i] = initValue;
    }
     while (!(i === last));
  return array;
}
function booleanArrayOf(arr) {
  var tmp0 = 'BooleanArray';
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'withType' call
  var array = arr.slice();
  array.$type$ = tmp0;
  // Inline function 'kotlin.js.unsafeCast' call
  return array;
}
function charArrayOf(arr) {
  var tmp0 = 'CharArray';
  // Inline function 'withType' call
  var array = new Uint16Array(arr);
  array.$type$ = tmp0;
  // Inline function 'kotlin.js.unsafeCast' call
  return array;
}
function get_buf() {
  _init_properties_bitUtils_kt__nfcg4k();
  return buf;
}
var buf;
function get_bufFloat64() {
  _init_properties_bitUtils_kt__nfcg4k();
  return bufFloat64;
}
var bufFloat64;
var bufFloat32;
function get_bufInt32() {
  _init_properties_bitUtils_kt__nfcg4k();
  return bufInt32;
}
var bufInt32;
function get_lowIndex() {
  _init_properties_bitUtils_kt__nfcg4k();
  return lowIndex;
}
var lowIndex;
function get_highIndex() {
  _init_properties_bitUtils_kt__nfcg4k();
  return highIndex;
}
var highIndex;
function getNumberHashCode(obj) {
  _init_properties_bitUtils_kt__nfcg4k();
  // Inline function 'kotlin.js.jsBitwiseOr' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  if ((obj | 0) === obj) {
    return numberToInt(obj);
  }
  get_bufFloat64()[0] = obj;
  return imul_0(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
}
var properties_initialized_bitUtils_kt_i2bo3e;
function _init_properties_bitUtils_kt__nfcg4k() {
  if (!properties_initialized_bitUtils_kt_i2bo3e) {
    properties_initialized_bitUtils_kt_i2bo3e = true;
    buf = new ArrayBuffer(8);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufFloat64 = new Float64Array(get_buf());
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufFloat32 = new Float32Array(get_buf());
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufInt32 = new Int32Array(get_buf());
    // Inline function 'kotlin.run' call
    get_bufFloat64()[0] = -1.0;
    lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
    highIndex = 1 - get_lowIndex() | 0;
  }
}
function get_ZERO() {
  _init_properties_boxedLong_kt__v24qrw();
  return ZERO;
}
var ZERO;
function get_ONE() {
  _init_properties_boxedLong_kt__v24qrw();
  return ONE;
}
var ONE;
function get_NEG_ONE() {
  _init_properties_boxedLong_kt__v24qrw();
  return NEG_ONE;
}
var NEG_ONE;
function get_MAX_VALUE() {
  _init_properties_boxedLong_kt__v24qrw();
  return MAX_VALUE;
}
var MAX_VALUE;
function get_MIN_VALUE() {
  _init_properties_boxedLong_kt__v24qrw();
  return MIN_VALUE;
}
var MIN_VALUE;
function get_TWO_PWR_24_() {
  _init_properties_boxedLong_kt__v24qrw();
  return TWO_PWR_24_;
}
var TWO_PWR_24_;
var longArrayClass;
function compare(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (equalsLong(_this__u8e3s4, other)) {
    return 0;
  }
  var thisNeg = isNegative(_this__u8e3s4);
  var otherNeg = isNegative(other);
  return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
}
function convertToInt(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.o1_1;
}
function toNumber(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.p1_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
}
function toStringImpl(_this__u8e3s4, radix) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(_this__u8e3s4)) {
    return '0';
  }
  if (isNegative(_this__u8e3s4)) {
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      var radixLong = fromInt(radix);
      var div = divide(_this__u8e3s4, radixLong);
      var rem = convertToInt(subtract(multiply(div, radixLong), _this__u8e3s4));
      var tmp = toStringImpl(div, radix);
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      return tmp + rem.toString(radix);
    } else {
      return '-' + toStringImpl(negate(_this__u8e3s4), radix);
    }
  }
  var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
  var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
  var rem_0 = _this__u8e3s4;
  var result = '';
  while (true) {
    var remDiv = divide(rem_0, radixToPower);
    var intval = convertToInt(subtract(rem_0, multiply(remDiv, radixToPower)));
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var digits = intval.toString(radix);
    rem_0 = remDiv;
    if (isZero(rem_0)) {
      return digits + result;
    } else {
      while (digits.length < digitsPerTime) {
        digits = '0' + digits;
      }
      result = digits + result;
    }
  }
}
function equalsLong(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.p1_1 === other.p1_1 && _this__u8e3s4.o1_1 === other.o1_1;
}
function hashCode(l) {
  _init_properties_boxedLong_kt__v24qrw();
  return l.o1_1 ^ l.p1_1;
}
function fromInt(value) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(value, value < 0 ? -1 : 0);
}
function isNegative(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.p1_1 < 0;
}
function subtract(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return add(_this__u8e3s4, negate(other));
}
function getLowBitsUnsigned(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.o1_1 >= 0 ? _this__u8e3s4.o1_1 : 4.294967296E9 + _this__u8e3s4.o1_1;
}
function isZero(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.p1_1 === 0 && _this__u8e3s4.o1_1 === 0;
}
function multiply(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(_this__u8e3s4)) {
    return get_ZERO();
  } else if (isZero(other)) {
    return get_ZERO();
  }
  if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
    return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
  } else if (equalsLong(other, get_MIN_VALUE())) {
    return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
  }
  if (isNegative(_this__u8e3s4)) {
    var tmp;
    if (isNegative(other)) {
      tmp = multiply(negate(_this__u8e3s4), negate(other));
    } else {
      tmp = negate(multiply(negate(_this__u8e3s4), other));
    }
    return tmp;
  } else if (isNegative(other)) {
    return negate(multiply(_this__u8e3s4, negate(other)));
  }
  if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
    return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
  }
  var a48 = _this__u8e3s4.p1_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.p1_1 & 65535;
  var a16 = _this__u8e3s4.o1_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.o1_1 & 65535;
  var b48 = other.p1_1 >>> 16 | 0;
  var b32 = other.p1_1 & 65535;
  var b16 = other.o1_1 >>> 16 | 0;
  var b00 = other.o1_1 & 65535;
  var c48 = 0;
  var c32 = 0;
  var c16 = 0;
  var c00 = 0;
  c00 = c00 + imul_0(a00, b00) | 0;
  c16 = c16 + (c00 >>> 16 | 0) | 0;
  c00 = c00 & 65535;
  c16 = c16 + imul_0(a16, b00) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c16 = c16 + imul_0(a00, b16) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c32 = c32 + imul_0(a32, b00) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c32 = c32 + imul_0(a16, b16) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c32 = c32 + imul_0(a00, b32) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c48 = c48 + (((imul_0(a48, b00) + imul_0(a32, b16) | 0) + imul_0(a16, b32) | 0) + imul_0(a00, b48) | 0) | 0;
  c48 = c48 & 65535;
  return new Long(c16 << 16 | c00, c48 << 16 | c32);
}
function negate(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return add(invert(_this__u8e3s4), new Long(1, 0));
}
function fromNumber(value) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isNaN_0(value)) {
    return get_ZERO();
  } else if (value <= -9.223372036854776E18) {
    return get_MIN_VALUE();
  } else if (value + 1 >= 9.223372036854776E18) {
    return get_MAX_VALUE();
  } else if (value < 0) {
    return negate(fromNumber(-value));
  } else {
    var twoPwr32 = 4.294967296E9;
    // Inline function 'kotlin.js.jsBitwiseOr' call
    var tmp = value % twoPwr32 | 0;
    // Inline function 'kotlin.js.jsBitwiseOr' call
    var tmp$ret$1 = value / twoPwr32 | 0;
    return new Long(tmp, tmp$ret$1);
  }
}
function add(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  var a48 = _this__u8e3s4.p1_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.p1_1 & 65535;
  var a16 = _this__u8e3s4.o1_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.o1_1 & 65535;
  var b48 = other.p1_1 >>> 16 | 0;
  var b32 = other.p1_1 & 65535;
  var b16 = other.o1_1 >>> 16 | 0;
  var b00 = other.o1_1 & 65535;
  var c48 = 0;
  var c32 = 0;
  var c16 = 0;
  var c00 = 0;
  c00 = c00 + (a00 + b00 | 0) | 0;
  c16 = c16 + (c00 >>> 16 | 0) | 0;
  c00 = c00 & 65535;
  c16 = c16 + (a16 + b16 | 0) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c32 = c32 + (a32 + b32 | 0) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c48 = c48 + (a48 + b48 | 0) | 0;
  c48 = c48 & 65535;
  return new Long(c16 << 16 | c00, c48 << 16 | c32);
}
function isOdd(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return (_this__u8e3s4.o1_1 & 1) === 1;
}
function lessThan(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) < 0;
}
function invert(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(~_this__u8e3s4.o1_1, ~_this__u8e3s4.p1_1);
}
function divide(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(other)) {
    throw Exception_init_$Create$_0('division by zero');
  } else if (isZero(_this__u8e3s4)) {
    return get_ZERO();
  }
  if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
    if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
      return get_MIN_VALUE();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ONE();
    } else {
      var halfThis = shiftRight(_this__u8e3s4, 1);
      var approx = shiftLeft(divide(halfThis, other), 1);
      if (equalsLong(approx, get_ZERO())) {
        return isNegative(other) ? get_ONE() : get_NEG_ONE();
      } else {
        var rem = subtract(_this__u8e3s4, multiply(other, approx));
        return add(approx, divide(rem, other));
      }
    }
  } else if (equalsLong(other, get_MIN_VALUE())) {
    return get_ZERO();
  }
  if (isNegative(_this__u8e3s4)) {
    var tmp;
    if (isNegative(other)) {
      tmp = divide(negate(_this__u8e3s4), negate(other));
    } else {
      tmp = negate(divide(negate(_this__u8e3s4), other));
    }
    return tmp;
  } else if (isNegative(other)) {
    return negate(divide(_this__u8e3s4, negate(other)));
  }
  var res = get_ZERO();
  var rem_0 = _this__u8e3s4;
  while (greaterThanOrEqual(rem_0, other)) {
    var approxDouble = toNumber(rem_0) / toNumber(other);
    var approx2 = Math.max(1.0, Math.floor(approxDouble));
    var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
    var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
    var approxRes = fromNumber(approx2);
    var approxRem = multiply(approxRes, other);
    while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
      approx2 = approx2 - delta;
      approxRes = fromNumber(approx2);
      approxRem = multiply(approxRes, other);
    }
    if (isZero(approxRes)) {
      approxRes = get_ONE();
    }
    res = add(res, approxRes);
    rem_0 = subtract(rem_0, approxRem);
  }
  return res;
}
function shiftRight(_this__u8e3s4, numBits) {
  _init_properties_boxedLong_kt__v24qrw();
  var numBits_0 = numBits & 63;
  if (numBits_0 === 0) {
    return _this__u8e3s4;
  } else {
    if (numBits_0 < 32) {
      return new Long(_this__u8e3s4.o1_1 >>> numBits_0 | 0 | _this__u8e3s4.p1_1 << (32 - numBits_0 | 0), _this__u8e3s4.p1_1 >> numBits_0);
    } else {
      return new Long(_this__u8e3s4.p1_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.p1_1 >= 0 ? 0 : -1);
    }
  }
}
function shiftLeft(_this__u8e3s4, numBits) {
  _init_properties_boxedLong_kt__v24qrw();
  var numBits_0 = numBits & 63;
  if (numBits_0 === 0) {
    return _this__u8e3s4;
  } else {
    if (numBits_0 < 32) {
      return new Long(_this__u8e3s4.o1_1 << numBits_0, _this__u8e3s4.p1_1 << numBits_0 | (_this__u8e3s4.o1_1 >>> (32 - numBits_0 | 0) | 0));
    } else {
      return new Long(0, _this__u8e3s4.o1_1 << (numBits_0 - 32 | 0));
    }
  }
}
function greaterThan(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) > 0;
}
function greaterThanOrEqual(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) >= 0;
}
function modulo(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return subtract(_this__u8e3s4, multiply(divide(_this__u8e3s4, other), other));
}
function bitwiseAnd(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(_this__u8e3s4.o1_1 & other.o1_1, _this__u8e3s4.p1_1 & other.p1_1);
}
function bitwiseXor(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(_this__u8e3s4.o1_1 ^ other.o1_1, _this__u8e3s4.p1_1 ^ other.p1_1);
}
function shiftRightUnsigned(_this__u8e3s4, numBits) {
  _init_properties_boxedLong_kt__v24qrw();
  var numBits_0 = numBits & 63;
  if (numBits_0 === 0) {
    return _this__u8e3s4;
  } else {
    if (numBits_0 < 32) {
      return new Long(_this__u8e3s4.o1_1 >>> numBits_0 | 0 | _this__u8e3s4.p1_1 << (32 - numBits_0 | 0), _this__u8e3s4.p1_1 >>> numBits_0 | 0);
    } else {
      var tmp;
      if (numBits_0 === 32) {
        tmp = new Long(_this__u8e3s4.p1_1, 0);
      } else {
        tmp = new Long(_this__u8e3s4.p1_1 >>> (numBits_0 - 32 | 0) | 0, 0);
      }
      return tmp;
    }
  }
}
function numberToLong(a) {
  _init_properties_boxedLong_kt__v24qrw();
  var tmp;
  if (a instanceof Long) {
    tmp = a;
  } else {
    tmp = fromNumber(a);
  }
  return tmp;
}
function isLongArray(a) {
  _init_properties_boxedLong_kt__v24qrw();
  return isJsArray(a) && a.$type$ === 'LongArray';
}
function longArrayClass$lambda(it) {
  _init_properties_boxedLong_kt__v24qrw();
  return !(it == null) ? isLongArray(it) : false;
}
var properties_initialized_boxedLong_kt_lfwt2;
function _init_properties_boxedLong_kt__v24qrw() {
  if (!properties_initialized_boxedLong_kt_lfwt2) {
    properties_initialized_boxedLong_kt_lfwt2 = true;
    ZERO = fromInt(0);
    ONE = fromInt(1);
    NEG_ONE = fromInt(-1);
    MAX_VALUE = new Long(-1, 2147483647);
    MIN_VALUE = new Long(0, -2147483648);
    TWO_PWR_24_ = fromInt(16777216);
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp = Array;
    longArrayClass = new PrimitiveKClassImpl(tmp, 'LongArray', longArrayClass$lambda);
  }
}
function charSequenceGet(a, index) {
  var tmp;
  if (isString(a)) {
    tmp = charCodeAt(a, index);
  } else {
    tmp = a.b(index);
  }
  return tmp;
}
function isString(a) {
  return typeof a === 'string';
}
function charCodeAt(_this__u8e3s4, index) {
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.charCodeAt(index);
}
function charSequenceLength(a) {
  var tmp;
  if (isString(a)) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = a.length;
  } else {
    tmp = a.a();
  }
  return tmp;
}
function charSequenceSubSequence(a, startIndex, endIndex) {
  var tmp;
  if (isString(a)) {
    tmp = substring(a, startIndex, endIndex);
  } else {
    tmp = a.c(startIndex, endIndex);
  }
  return tmp;
}
function arrayToString(array) {
  return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
}
function contentEqualsInternal(_this__u8e3s4, other) {
  // Inline function 'kotlin.js.asDynamic' call
  var a = _this__u8e3s4;
  // Inline function 'kotlin.js.asDynamic' call
  var b = other;
  if (a === b)
    return true;
  if (a == null || b == null || !isArrayish(b) || a.length != b.length)
    return false;
  var inductionVariable = 0;
  var last = a.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!equals(a[i], b[i])) {
        return false;
      }
    }
     while (inductionVariable < last);
  return true;
}
function contentHashCodeInternal(_this__u8e3s4) {
  // Inline function 'kotlin.js.asDynamic' call
  var a = _this__u8e3s4;
  if (a == null)
    return 0;
  var result = 1;
  var inductionVariable = 0;
  var last = a.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      result = imul_0(result, 31) + hashCode_0(a[i]) | 0;
    }
     while (inductionVariable < last);
  return result;
}
function arrayToString$lambda(it) {
  return toString_1(it);
}
function compareTo(a, b) {
  var tmp;
  switch (typeof a) {
    case 'number':
      var tmp_0;
      if (typeof b === 'number') {
        tmp_0 = doubleCompareTo(a, b);
      } else {
        if (b instanceof Long) {
          tmp_0 = doubleCompareTo(a, toNumber(b));
        } else {
          tmp_0 = primitiveCompareTo(a, b);
        }
      }

      tmp = tmp_0;
      break;
    case 'string':
    case 'boolean':
    case 'bigint':
      tmp = primitiveCompareTo(a, b);
      break;
    default:
      tmp = compareToDoNotIntrinsicify(a, b);
      break;
  }
  return tmp;
}
function doubleCompareTo(a, b) {
  var tmp;
  if (a < b) {
    tmp = -1;
  } else if (a > b) {
    tmp = 1;
  } else if (a === b) {
    var tmp_0;
    if (a !== 0) {
      tmp_0 = 0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      var ia = 1 / a;
      var tmp_1;
      // Inline function 'kotlin.js.asDynamic' call
      if (ia === 1 / b) {
        tmp_1 = 0;
      } else {
        if (ia < 0) {
          tmp_1 = -1;
        } else {
          tmp_1 = 1;
        }
      }
      tmp_0 = tmp_1;
    }
    tmp = tmp_0;
  } else if (a !== a) {
    tmp = b !== b ? 0 : 1;
  } else {
    tmp = -1;
  }
  return tmp;
}
function primitiveCompareTo(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
function compareToDoNotIntrinsicify(a, b) {
  return a.d(b);
}
function identityHashCode(obj) {
  return getObjectHashCode(obj);
}
function getObjectHashCode(obj) {
  // Inline function 'kotlin.js.jsIn' call
  if (!('kotlinHashCodeValue$' in obj)) {
    var hash = calculateRandomHash();
    var descriptor = new Object();
    descriptor.value = hash;
    descriptor.enumerable = false;
    Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
  }
  // Inline function 'kotlin.js.unsafeCast' call
  return obj['kotlinHashCodeValue$'];
}
function calculateRandomHash() {
  // Inline function 'kotlin.js.jsBitwiseOr' call
  return Math.random() * 4.294967296E9 | 0;
}
function objectCreate(proto) {
  proto = proto === VOID ? null : proto;
  return Object.create(proto);
}
function defineProp(obj, name, getter, setter, enumerable) {
  return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
}
function toString_1(o) {
  var tmp;
  if (o == null) {
    tmp = 'null';
  } else if (isArrayish(o)) {
    tmp = '[...]';
  } else if (!(typeof o.toString === 'function')) {
    tmp = anyToString(o);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = o.toString();
  }
  return tmp;
}
function anyToString(o) {
  return Object.prototype.toString.call(o);
}
function equals(obj1, obj2) {
  if (obj1 == null) {
    return obj2 == null;
  }
  if (obj2 == null) {
    return false;
  }
  if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
    return obj1.equals(obj2);
  }
  if (obj1 !== obj1) {
    return obj2 !== obj2;
  }
  if (typeof obj1 === 'number' && typeof obj2 === 'number') {
    var tmp;
    if (obj1 === obj2) {
      var tmp_0;
      if (obj1 !== 0) {
        tmp_0 = true;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var tmp_1 = 1 / obj1;
        // Inline function 'kotlin.js.asDynamic' call
        tmp_0 = tmp_1 === 1 / obj2;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  }
  if (isCallableReference(obj1) && isCallableReference(obj2)) {
    if (obj1 === obj2)
      return true;
    if (obj1.$id != obj2.$id)
      return false;
    if (obj1.$flags != obj2.$flags)
      return false;
    if (obj1.$arity != obj2.$arity)
      return false;
    if (obj1.$bound == null && obj2.$bound == null)
      return true;
    if (obj1.$bound === obj2.$bound)
      return true;
    if (!isJsArray(obj1.$bound) || !isJsArray(obj2.$bound))
      return false;
    // Inline function 'kotlin.js.unsafeCast' call
    var bound1 = obj1.$bound;
    // Inline function 'kotlin.js.unsafeCast' call
    var bound2 = obj2.$bound;
    return contentEqualsInternal(bound1, bound2);
  }
  return obj1 === obj2;
}
function hashCode_0(obj) {
  if (obj == null)
    return 0;
  var typeOf = typeof obj;
  var tmp;
  switch (typeOf) {
    case 'object':
      tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
      break;
    case 'function':
      tmp = isCallableReference(obj) ? getCallableReferenceHashCode(obj) : getObjectHashCode(obj);
      break;
    case 'number':
      tmp = getNumberHashCode(obj);
      break;
    case 'boolean':
      // Inline function 'kotlin.js.unsafeCast' call

      tmp = getBooleanHashCode(obj);
      break;
    case 'string':
      tmp = getStringHashCode(String(obj));
      break;
    case 'bigint':
      // Inline function 'kotlin.js.unsafeCast' call

      tmp = getBigIntHashCode(obj);
      break;
    case 'symbol':
      tmp = getSymbolHashCode(obj);
      break;
    default:
      tmp = function () {
        throw new Error('Unexpected typeof `' + typeOf + '`');
      }();
      break;
  }
  return tmp;
}
function getCallableReferenceHashCode(obj) {
  // Inline function 'kotlin.js.unsafeCast' call
  var hash = obj.$flags;
  hash = imul_0(31, hash) + hashCode_0(obj.$id) | 0;
  var tmp = imul_0(31, hash);
  var tmp0_elvis_lhs = obj.$arity;
  // Inline function 'kotlin.js.unsafeCast' call
  hash = tmp + (tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs) | 0;
  var bound = obj.$bound;
  if (bound != null && isJsArray(bound)) {
    // Inline function 'kotlin.js.unsafeCast' call
    var boundArray = bound;
    hash = imul_0(31, hash) + contentHashCodeInternal(boundArray) | 0;
  }
  return hash;
}
function getBooleanHashCode(value) {
  return value ? 1231 : 1237;
}
function getStringHashCode(str) {
  var hash = 0;
  var length = str.length;
  var inductionVariable = 0;
  var last = length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.js.asDynamic' call
      var code = str.charCodeAt(i);
      hash = imul_0(hash, 31) + code | 0;
    }
     while (!(i === last));
  return hash;
}
function getBigIntHashCode(value) {
  var shiftNumber = BigInt(32);
  var mask = BigInt(4.294967295E9);
  var bigNumber = abs(value);
  var hashCode = 0;
  var tmp;
  // Inline function 'kotlin.js.internal.isNegative' call
  if (value < 0) {
    tmp = -1;
  } else {
    tmp = 1;
  }
  var signum = tmp;
  $l$loop: while (true) {
    // Inline function 'kotlin.js.internal.isZero' call
    if (!!(bigNumber == 0)) {
      break $l$loop;
    }
    // Inline function 'kotlin.js.internal.and' call
    // Inline function 'kotlin.js.jsBitwiseAnd' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.internal.toNumber' call
    var self_0 = bigNumber & mask;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var chunk = Number(self_0);
    hashCode = imul_0(31, hashCode) + chunk | 0;
    // Inline function 'kotlin.js.internal.shr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bigNumber = bigNumber >> shiftNumber;
  }
  return imul_0(hashCode, signum);
}
function getSymbolHashCode(value) {
  var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
  var cachedHashCode = hashCodeMap.get(value);
  if (cachedHashCode !== VOID)
    return cachedHashCode;
  var hash = calculateRandomHash();
  hashCodeMap.set(value, hash);
  return hash;
}
function symbolIsSharable(symbol) {
  return Symbol.keyFor(symbol) != VOID;
}
function getSymbolMap() {
  if (symbolMap === VOID) {
    symbolMap = new Map();
  }
  return symbolMap;
}
function getSymbolWeakMap() {
  if (symbolWeakMap === VOID) {
    symbolWeakMap = new WeakMap();
  }
  return symbolWeakMap;
}
var symbolMap;
var symbolWeakMap;
function unboxIntrinsic(x) {
  // Inline function 'kotlin.error' call
  var message = 'Should be lowered';
  throw IllegalStateException_init_$Create$_0(toString_1(message));
}
function captureStack(instance, constructorFunction) {
  if (Error.captureStackTrace != null) {
    Error.captureStackTrace(instance, constructorFunction);
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    instance.stack = (new Error()).stack;
  }
}
function protoOf(constructor) {
  return constructor.prototype;
}
function defineMessage(message, cause) {
  var tmp;
  if (isUndefined(message)) {
    var tmp_0;
    if (isUndefined(cause)) {
      tmp_0 = message;
    } else {
      var tmp1_elvis_lhs = cause == null ? null : cause.toString();
      tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
    }
    tmp = tmp_0;
  } else {
    tmp = message == null ? VOID : message;
  }
  return tmp;
}
function isUndefined(value) {
  return value === VOID;
}
function extendThrowable(this_, message, cause) {
  defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
  defineFieldOnInstance(this_, 'cause', cause);
  defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
}
function defineFieldOnInstance(this_, name, value) {
  Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
}
function THROW_NPE() {
  throw NullPointerException_init_$Create$();
}
function THROW_CCE() {
  throw ClassCastException_init_$Create$();
}
function ensureNotNull(v) {
  var tmp;
  if (v == null) {
    THROW_NPE();
  } else {
    tmp = v;
  }
  return tmp;
}
function jsGenerateInterfaceSymbol() {
  return generateInterfaceSymbolById();
}
function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
  var undef = VOID;
  return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor};
}
function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'class';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  if (!(parent == null)) {
    ctor.prototype = Object.create(parent.prototype);
    ctor.prototype.constructor = ctor;
  }
  var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
  ctor.$metadata$ = metadata;
  var prototype = ctor.prototype;
  if (!(interfaces == null)) {
    var inductionVariable = 0;
    var last = interfaces.length;
    while (inductionVariable < last) {
      var i = interfaces[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      Object.assign(prototype, i.prototype);
      prototype[i.Symbol] = true;
    }
  }
  if (kind === 'interface') {
    ctor.Symbol = generateInterfaceSymbolById();
  }
}
function generateInterfaceSymbolById() {
  return '#__interface_' + generateInterfaceId();
}
function generateInterfaceId() {
  if (globalInterfaceId === VOID) {
    globalInterfaceId = 0;
  }
  // Inline function 'kotlin.js.unsafeCast' call
  globalInterfaceId = globalInterfaceId + 1 | 0;
  return globalInterfaceId;
}
var globalInterfaceId;
function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'object';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'interface';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
  initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function numberToInt(a) {
  var tmp;
  if (a instanceof Long) {
    tmp = convertToInt(a);
  } else {
    tmp = doubleToInt(a);
  }
  return tmp;
}
function doubleToInt(a) {
  var tmp;
  if (a > 2147483647) {
    tmp = 2147483647;
  } else if (a < -2147483648) {
    tmp = -2147483648;
  } else {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    tmp = a | 0;
  }
  return tmp;
}
function numberToDouble(a) {
  // Inline function 'kotlin.js.unsafeCast' call
  return Number(a);
}
function numberRangeToNumber(start, endInclusive) {
  return new IntRange(start, endInclusive);
}
function get_propertyRefClassMetadataCache() {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return propertyRefClassMetadataCache;
}
var propertyRefClassMetadataCache;
function metadataObject() {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return createMetadata('class', VOID, VOID, VOID, VOID, VOID);
}
function getPropertyCallableRef(name, paramCount, superType, getter, setter, linkageError) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  getter.get = getter;
  getter.set = setter;
  getter.callableName = name;
  // Inline function 'kotlin.js.unsafeCast' call
  return getPropertyRefClass(getter, getKPropMetadata(paramCount, setter), superType);
}
function getPropertyRefClass(obj, metadata, superType) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  obj.$metadata$ = metadata;
  obj.constructor = obj;
  var symbol = superType.Symbol;
  if (symbol != null) {
    // Inline function 'kotlin.js.asDynamic' call
    obj[symbol] = true;
  }
  Object.assign(obj, superType.prototype);
  return obj;
}
function getKPropMetadata(paramCount, setter) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return get_propertyRefClassMetadataCache()[paramCount][setter == null ? 0 : 1];
}
function constructCallableReference(callable, arity, flags, signatureId, name, bounds) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  callable.callableName = name;
  callable.$flags = flags;
  callable.$arity = arity;
  callable.$id = signatureId;
  callable.$bound = bounds;
  return callable;
}
var properties_initialized_reflectRuntime_kt_inkhwd;
function _init_properties_reflectRuntime_kt__5r4uu3() {
  if (!properties_initialized_reflectRuntime_kt_inkhwd) {
    properties_initialized_reflectRuntime_kt_inkhwd = true;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = [metadataObject(), metadataObject()];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = [metadataObject(), metadataObject()];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    propertyRefClassMetadataCache = [tmp, tmp_0, [metadataObject(), metadataObject()]];
  }
}
function isArrayish(o) {
  return isJsArray(o) || isView(o);
}
function isJsArray(obj) {
  // Inline function 'kotlin.js.unsafeCast' call
  return Array.isArray(obj);
}
function isCallableReference(value) {
  return typeof value === 'function' && value.$flags != null && value.$arity != null;
}
function isInterface(obj, iface) {
  return obj[iface.Symbol] === true;
}
function isArray(obj) {
  var tmp;
  if (isJsArray(obj)) {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = !obj.$type$;
  } else {
    tmp = false;
  }
  return tmp;
}
function isNumber(a) {
  var tmp;
  if (typeof a === 'number') {
    tmp = true;
  } else {
    tmp = a instanceof Long;
  }
  return tmp;
}
function isComparable(value) {
  var type = typeof value;
  return type === 'string' || type === 'boolean' || isNumber(value) || isInterface(value, Comparable);
}
function isCharSequence(value) {
  return typeof value === 'string' || isInterface(value, CharSequence);
}
function get_VOID() {
  _init_properties_void_kt__3zg9as();
  return VOID;
}
var VOID;
var properties_initialized_void_kt_e4ret2;
function _init_properties_void_kt__3zg9as() {
  if (!properties_initialized_void_kt_e4ret2) {
    properties_initialized_void_kt_e4ret2 = true;
    VOID = void 0;
  }
}
function fill(_this__u8e3s4, element, fromIndex, toIndex) {
  fromIndex = fromIndex === VOID ? 0 : fromIndex;
  toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
  Companion_instance_4.t1(fromIndex, toIndex, _this__u8e3s4.length);
  // Inline function 'kotlin.js.nativeFill' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4.fill(element, fromIndex, toIndex);
}
function fill_0(_this__u8e3s4, element, fromIndex, toIndex) {
  fromIndex = fromIndex === VOID ? 0 : fromIndex;
  toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
  Companion_instance_4.t1(fromIndex, toIndex, _this__u8e3s4.length);
  // Inline function 'kotlin.js.nativeFill' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4.fill(element, fromIndex, toIndex);
}
function fill_1(_this__u8e3s4, element, fromIndex, toIndex) {
  fromIndex = fromIndex === VOID ? 0 : fromIndex;
  toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
  Companion_instance_4.t1(fromIndex, toIndex, _this__u8e3s4.length);
  // Inline function 'kotlin.js.nativeFill' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4.fill(element, fromIndex, toIndex);
}
function asList(_this__u8e3s4) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return new ArrayList(_this__u8e3s4);
}
function sortWith(_this__u8e3s4, comparator) {
  if (_this__u8e3s4.length > 1) {
    sortArrayWith(_this__u8e3s4, comparator);
  }
}
function copyOf(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  if (!(newSize >= 0)) {
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var size = _this__u8e3s4.length;
  var tmp;
  if (newSize < 16 || size < 16) {
    tmp = fillFrom(_this__u8e3s4, new Int32Array(newSize));
  } else if (newSize > size) {
    // Inline function 'kotlin.also' call
    var this_0 = new Int32Array(newSize);
    // Inline function 'kotlin.js.asDynamic' call
    this_0.set(_this__u8e3s4);
    tmp = this_0;
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.slice(0, newSize);
  }
  return tmp;
}
function copyOf_0(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  if (!(newSize >= 0)) {
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return arrayCopyResize(_this__u8e3s4, newSize, null);
}
function digitToIntImpl(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  var index = binarySearchRange(Digit_getInstance().u1_1, ch);
  var diff = ch - Digit_getInstance().u1_1[index] | 0;
  return diff < 10 ? diff : -1;
}
function binarySearchRange(array, needle) {
  var bottom = 0;
  var top = array.length - 1 | 0;
  var middle = -1;
  var value = 0;
  while (bottom <= top) {
    middle = (bottom + top | 0) / 2 | 0;
    value = array[middle];
    if (needle > value)
      bottom = middle + 1 | 0;
    else if (needle === value)
      return middle;
    else
      top = middle - 1 | 0;
  }
  return middle - (needle < value ? 1 : 0) | 0;
}
function Digit() {
  Digit_instance = this;
  var tmp = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp.u1_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
}
var Digit_instance;
function Digit_getInstance() {
  if (Digit_instance == null)
    new Digit();
  return Digit_instance;
}
function isWhitespaceImpl(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  return (9 <= ch ? ch <= 13 : false) || (28 <= ch ? ch <= 32 : false) || ch === 160 || (ch > 4096 && (ch === 5760 || (8192 <= ch ? ch <= 8202 : false) || ch === 8232 || ch === 8233 || ch === 8239 || ch === 8287 || ch === 12288));
}
function Comparator() {
}
function isNaN_0(_this__u8e3s4) {
  return !(_this__u8e3s4 === _this__u8e3s4);
}
function takeHighestOneBit(_this__u8e3s4) {
  var tmp;
  if (_this__u8e3s4 === 0) {
    tmp = 0;
  } else {
    // Inline function 'kotlin.countLeadingZeroBits' call
    tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
  }
  return tmp;
}
function Unit() {
}
protoOf(Unit).toString = function () {
  return 'kotlin.Unit';
};
var Unit_instance;
function Unit_getInstance() {
  return Unit_instance;
}
function collectionToArray(collection) {
  return collectionToArrayCommonImpl(collection);
}
function terminateCollectionToArray(collectionSize, array) {
  return array;
}
function arrayOfNulls(reference, size) {
  // Inline function 'kotlin.arrayOfNulls' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return Array(size);
}
function listOf(element) {
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$0 = [element];
  return new ArrayList(tmp$ret$0);
}
function checkIndexOverflow(index) {
  if (index < 0) {
    throwIndexOverflow();
  }
  return index;
}
function copyToArray(collection) {
  var tmp;
  // Inline function 'kotlin.js.asDynamic' call
  if (collection.toArray !== undefined) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = collection.toArray();
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = collectionToArray(collection);
  }
  return tmp;
}
function sortWith_0(_this__u8e3s4, comparator) {
  collectionsSort(_this__u8e3s4, comparator);
}
function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
  Companion_instance_4.t1(startIndex, endIndex, source.length);
  var rangeSize = endIndex - startIndex | 0;
  Companion_instance_4.t1(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
  if (isView(destination) && isView(source)) {
    // Inline function 'kotlin.js.asDynamic' call
    var subrange = source.subarray(startIndex, endIndex);
    // Inline function 'kotlin.js.asDynamic' call
    destination.set(subrange, destinationOffset);
  } else {
    if (!(source === destination) || destinationOffset <= startIndex) {
      var inductionVariable = 0;
      if (inductionVariable < rangeSize)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          destination[destinationOffset + index | 0] = source[startIndex + index | 0];
        }
         while (inductionVariable < rangeSize);
    } else {
      var inductionVariable_0 = rangeSize - 1 | 0;
      if (0 <= inductionVariable_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + -1 | 0;
          destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
        }
         while (0 <= inductionVariable_0);
    }
  }
}
function mapCapacity(expectedSize) {
  return expectedSize;
}
function collectionsSort(list, comparator) {
  if (list.j() <= 1)
    return Unit_instance;
  var array = copyToArray(list);
  sortArrayWith(array, comparator);
  var inductionVariable = 0;
  var last = array.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      list.v1(i, array[i]);
    }
     while (inductionVariable < last);
}
function setOf(element) {
  return hashSetOf([element]);
}
function AbstractMutableCollection() {
  AbstractCollection.call(this);
}
protoOf(AbstractMutableCollection).w1 = function (elements) {
  this.x1();
  var modified = false;
  var _iterator__ex2g4s = elements.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (this.e(element))
      modified = true;
  }
  return modified;
};
protoOf(AbstractMutableCollection).toJSON = function () {
  return this.toArray();
};
protoOf(AbstractMutableCollection).x1 = function () {
};
function IteratorImpl($outer) {
  this.a2_1 = $outer;
  this.y1_1 = 0;
  this.z1_1 = -1;
}
protoOf(IteratorImpl).h = function () {
  return this.y1_1 < this.a2_1.j();
};
protoOf(IteratorImpl).i = function () {
  if (!this.h())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.y1_1;
  this.y1_1 = _unary__edvuaz + 1 | 0;
  tmp.z1_1 = _unary__edvuaz;
  return this.a2_1.n(this.z1_1);
};
protoOf(IteratorImpl).b2 = function () {
  // Inline function 'kotlin.check' call
  if (!!(this.z1_1 === -1)) {
    var message = 'Call next() or previous() before removing element from the iterator.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  this.a2_1.d2(this.z1_1);
  this.y1_1 = this.z1_1;
  this.z1_1 = -1;
};
function ListIteratorImpl($outer, index) {
  this.h2_1 = $outer;
  IteratorImpl.call(this, $outer);
  Companion_instance_4.i2(index, this.h2_1.j());
  this.y1_1 = index;
}
protoOf(ListIteratorImpl).j2 = function () {
  return this.y1_1 > 0;
};
protoOf(ListIteratorImpl).k2 = function () {
  if (!this.j2())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  this.y1_1 = this.y1_1 - 1 | 0;
  tmp.z1_1 = this.y1_1;
  return this.h2_1.n(this.z1_1);
};
function AbstractMutableList() {
  AbstractMutableCollection.call(this);
  this.c2_1 = 0;
}
protoOf(AbstractMutableList).e = function (element) {
  this.x1();
  this.l2(this.j(), element);
  return true;
};
protoOf(AbstractMutableList).g = function () {
  return new IteratorImpl(this);
};
protoOf(AbstractMutableList).z = function (element) {
  return this.m2(element) >= 0;
};
protoOf(AbstractMutableList).m2 = function (element) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.indexOfFirst' call
    var index = 0;
    var _iterator__ex2g4s = this.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      if (equals(item, element)) {
        tmp$ret$0 = index;
        break $l$block;
      }
      index = index + 1 | 0;
    }
    tmp$ret$0 = -1;
  }
  return tmp$ret$0;
};
protoOf(AbstractMutableList).a1 = function (index) {
  return new ListIteratorImpl(this, index);
};
protoOf(AbstractMutableList).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtList) : false))
    return false;
  return Companion_instance_4.n2(this, other);
};
protoOf(AbstractMutableList).hashCode = function () {
  return Companion_instance_4.o2(this);
};
function AbstractMutableMap() {
  AbstractMap.call(this);
  this.r2_1 = null;
  this.s2_1 = null;
}
protoOf(AbstractMutableMap).t2 = function () {
  return new HashMapKeysDefault(this);
};
protoOf(AbstractMutableMap).u2 = function () {
  var tmp0_elvis_lhs = this.r2_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = this.t2();
    this.r2_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(AbstractMutableMap).x1 = function () {
};
function AbstractMutableSet() {
  AbstractMutableCollection.call(this);
}
protoOf(AbstractMutableSet).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtSet) : false))
    return false;
  return Companion_instance_6.z2(this, other);
};
protoOf(AbstractMutableSet).hashCode = function () {
  return Companion_instance_6.a3(this);
};
function arrayOfUninitializedElements(capacity) {
  // Inline function 'kotlin.require' call
  if (!(capacity >= 0)) {
    var message = 'capacity must be non-negative.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.arrayOfNulls' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return Array(capacity);
}
function resetRange(_this__u8e3s4, fromIndex, toIndex) {
  // Inline function 'kotlin.js.nativeFill' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4.fill(null, fromIndex, toIndex);
}
function copyOfUninitializedElements(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return copyOf_0(_this__u8e3s4, newSize);
}
function resetAt(_this__u8e3s4, index) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4[index] = null;
}
function Companion_1() {
  Companion_instance_1 = this;
  var tmp = this;
  // Inline function 'kotlin.also' call
  var this_0 = ArrayList_init_$Create$_0(0);
  this_0.m_1 = true;
  tmp.b3_1 = this_0;
}
var Companion_instance_1;
function Companion_getInstance_1() {
  if (Companion_instance_1 == null)
    new Companion_1();
  return Companion_instance_1;
}
function ArrayList_init_$Init$($this) {
  // Inline function 'kotlin.emptyArray' call
  var tmp$ret$0 = [];
  ArrayList.call($this, tmp$ret$0);
  return $this;
}
function ArrayList_init_$Create$() {
  return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
}
function ArrayList_init_$Init$_0(initialCapacity, $this) {
  // Inline function 'kotlin.emptyArray' call
  var tmp$ret$0 = [];
  ArrayList.call($this, tmp$ret$0);
  // Inline function 'kotlin.require' call
  if (!(initialCapacity >= 0)) {
    var message = 'Negative initial capacity: ' + initialCapacity;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return $this;
}
function ArrayList_init_$Create$_0(initialCapacity) {
  return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
}
function ArrayList_init_$Init$_1(elements, $this) {
  // Inline function 'kotlin.collections.toTypedArray' call
  var tmp$ret$0 = copyToArray(elements);
  ArrayList.call($this, tmp$ret$0);
  return $this;
}
function ArrayList_init_$Create$_1(elements) {
  return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
}
function increaseLength($this, amount) {
  var previous = $this.j();
  // Inline function 'kotlin.js.asDynamic' call
  $this.l_1.length = $this.j() + amount | 0;
  return previous;
}
function rangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_4.c3(index, $this.j());
  return index;
}
function insertionRangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_4.i2(index, $this.j());
  return index;
}
function ArrayList(array) {
  Companion_getInstance_1();
  AbstractMutableList.call(this);
  this.l_1 = array;
  this.m_1 = false;
}
protoOf(ArrayList).j = function () {
  return this.l_1.length;
};
protoOf(ArrayList).n = function (index) {
  return this.l_1[rangeCheck(this, index)];
};
protoOf(ArrayList).v1 = function (index, element) {
  this.x1();
  rangeCheck(this, index);
  // Inline function 'kotlin.apply' call
  var this_0 = this.l_1[index];
  this.l_1[index] = element;
  return this_0;
};
protoOf(ArrayList).e = function (element) {
  this.x1();
  // Inline function 'kotlin.js.asDynamic' call
  this.l_1.push(element);
  this.c2_1 = this.c2_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).l2 = function (index, element) {
  this.x1();
  // Inline function 'kotlin.js.asDynamic' call
  this.l_1.splice(insertionRangeCheck(this, index), 0, element);
  this.c2_1 = this.c2_1 + 1 | 0;
};
protoOf(ArrayList).w1 = function (elements) {
  this.x1();
  if (elements.o())
    return false;
  var offset = increaseLength(this, elements.j());
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = elements.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var index_0 = checkIndexOverflow(_unary__edvuaz);
    this.l_1[offset + index_0 | 0] = item;
  }
  this.c2_1 = this.c2_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).d2 = function (index) {
  this.x1();
  rangeCheck(this, index);
  this.c2_1 = this.c2_1 + 1 | 0;
  var tmp;
  if (index === get_lastIndex_2(this)) {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.l_1.pop();
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.l_1.splice(index, 1)[0];
  }
  return tmp;
};
protoOf(ArrayList).d3 = function (element) {
  this.x1();
  var inductionVariable = 0;
  var last = this.l_1.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (equals(this.l_1[index], element)) {
        // Inline function 'kotlin.js.asDynamic' call
        this.l_1.splice(index, 1);
        this.c2_1 = this.c2_1 + 1 | 0;
        return true;
      }
    }
     while (inductionVariable <= last);
  return false;
};
protoOf(ArrayList).e3 = function () {
  this.x1();
  var tmp = this;
  // Inline function 'kotlin.emptyArray' call
  tmp.l_1 = [];
  this.c2_1 = this.c2_1 + 1 | 0;
};
protoOf(ArrayList).m2 = function (element) {
  return indexOf(this.l_1, element);
};
protoOf(ArrayList).toString = function () {
  return arrayToString(this.l_1);
};
protoOf(ArrayList).f3 = function () {
  return [].slice.call(this.l_1);
};
protoOf(ArrayList).toArray = function () {
  return this.f3();
};
protoOf(ArrayList).x1 = function () {
  if (this.m_1)
    throw UnsupportedOperationException_init_$Create$();
};
var _stableSortingIsSupported;
function sortArrayWith(array, comparator) {
  if (getStableSortingIsSupported()) {
    var comparison = sortArrayWith$lambda(comparator);
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    mergeSort(array, 0, get_lastIndex_0(array), comparator);
  }
}
function getStableSortingIsSupported() {
  var tmp0_safe_receiver = _stableSortingIsSupported;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp0_safe_receiver;
  }
  _stableSortingIsSupported = false;
  // Inline function 'kotlin.js.unsafeCast' call
  var array = [];
  var inductionVariable = 0;
  if (inductionVariable < 600)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.js.asDynamic' call
      array.push(index);
    }
     while (inductionVariable < 600);
  var comparison = getStableSortingIsSupported$lambda;
  // Inline function 'kotlin.js.asDynamic' call
  array.sort(comparison);
  var inductionVariable_0 = 1;
  var last = array.length;
  if (inductionVariable_0 < last)
    do {
      var index_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var a = array[index_0 - 1 | 0];
      var b = array[index_0];
      if ((a & 3) === (b & 3) && a >= b)
        return false;
    }
     while (inductionVariable_0 < last);
  _stableSortingIsSupported = true;
  return true;
}
function mergeSort(array, start, endInclusive, comparator) {
  // Inline function 'kotlin.arrayOfNulls' call
  var size = array.length;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var buffer = Array(size);
  var result = mergeSort_0(array, buffer, start, endInclusive, comparator);
  if (!(result === array)) {
    var inductionVariable = start;
    if (inductionVariable <= endInclusive)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = result[i];
      }
       while (!(i === endInclusive));
  }
}
function mergeSort_0(array, buffer, start, end, comparator) {
  if (start === end) {
    return array;
  }
  var median = (start + end | 0) / 2 | 0;
  var left = mergeSort_0(array, buffer, start, median, comparator);
  var right = mergeSort_0(array, buffer, median + 1 | 0, end, comparator);
  var target = left === buffer ? array : buffer;
  var leftIndex = start;
  var rightIndex = median + 1 | 0;
  var inductionVariable = start;
  if (inductionVariable <= end)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (leftIndex <= median && rightIndex <= end) {
        var leftValue = left[leftIndex];
        var rightValue = right[rightIndex];
        if (comparator.compare(leftValue, rightValue) <= 0) {
          target[i] = leftValue;
          leftIndex = leftIndex + 1 | 0;
        } else {
          target[i] = rightValue;
          rightIndex = rightIndex + 1 | 0;
        }
      } else if (leftIndex <= median) {
        target[i] = left[leftIndex];
        leftIndex = leftIndex + 1 | 0;
      } else {
        target[i] = right[rightIndex];
        rightIndex = rightIndex + 1 | 0;
      }
    }
     while (!(i === end));
  return target;
}
function sortArrayWith$lambda($comparator) {
  return function (a, b) {
    return $comparator.compare(a, b);
  };
}
function getStableSortingIsSupported$lambda(a, b) {
  return (a & 3) - (b & 3) | 0;
}
function HashMap_init_$Init$(internalMap, $this) {
  AbstractMutableMap.call($this);
  HashMap.call($this);
  $this.k3_1 = internalMap;
  return $this;
}
function HashMap_init_$Init$_0($this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
  return $this;
}
function HashMap_init_$Create$() {
  return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
}
function HashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$_1(initialCapacity, loadFactor), $this);
  return $this;
}
function HashMap_init_$Init$_2(initialCapacity, $this) {
  HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
  return $this;
}
protoOf(HashMap).e1 = function (key) {
  return this.k3_1.m3(key);
};
protoOf(HashMap).t2 = function () {
  return new HashMapKeys(this.k3_1);
};
protoOf(HashMap).g1 = function () {
  var tmp0_elvis_lhs = this.l3_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = new HashMapEntrySet(this.k3_1);
    this.l3_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(HashMap).f1 = function (key) {
  return this.k3_1.f1(key);
};
protoOf(HashMap).v2 = function (key, value) {
  return this.k3_1.v2(key, value);
};
protoOf(HashMap).n3 = function (key) {
  return this.k3_1.n3(key);
};
protoOf(HashMap).j = function () {
  return this.k3_1.j();
};
function HashMap() {
  this.l3_1 = null;
}
function HashMapKeys(backing) {
  AbstractMutableSet.call(this);
  this.o3_1 = backing;
}
protoOf(HashMapKeys).j = function () {
  return this.o3_1.j();
};
protoOf(HashMapKeys).o = function () {
  return this.o3_1.j() === 0;
};
protoOf(HashMapKeys).z = function (element) {
  return this.o3_1.m3(element);
};
protoOf(HashMapKeys).e = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapKeys).w1 = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapKeys).g = function () {
  return this.o3_1.p3();
};
protoOf(HashMapKeys).x1 = function () {
  return this.o3_1.q3();
};
function HashMapEntrySet(backing) {
  HashMapEntrySetBase.call(this, backing);
}
protoOf(HashMapEntrySet).g = function () {
  return this.s3_1.t3();
};
function HashMapEntrySetBase(backing) {
  AbstractMutableSet.call(this);
  this.s3_1 = backing;
}
protoOf(HashMapEntrySetBase).j = function () {
  return this.s3_1.j();
};
protoOf(HashMapEntrySetBase).o = function () {
  return this.s3_1.j() === 0;
};
protoOf(HashMapEntrySetBase).u3 = function (element) {
  return this.s3_1.w3(element);
};
protoOf(HashMapEntrySetBase).z = function (element) {
  if (!(!(element == null) ? isInterface(element, Entry) : false))
    return false;
  return this.u3((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).v3 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).e = function (element) {
  return this.v3((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).w1 = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).b1 = function (elements) {
  return this.s3_1.x3(elements);
};
protoOf(HashMapEntrySetBase).x1 = function () {
  return this.s3_1.q3();
};
function HashMapKeysDefault$iterator$1($entryIterator) {
  this.y3_1 = $entryIterator;
}
protoOf(HashMapKeysDefault$iterator$1).h = function () {
  return this.y3_1.h();
};
protoOf(HashMapKeysDefault$iterator$1).i = function () {
  return this.y3_1.i().c1();
};
protoOf(HashMapKeysDefault$iterator$1).b2 = function () {
  return this.y3_1.b2();
};
function HashMapKeysDefault(backingMap) {
  AbstractMutableSet.call(this);
  this.z3_1 = backingMap;
}
protoOf(HashMapKeysDefault).a4 = function (element) {
  throw UnsupportedOperationException_init_$Create$_0('Add is not supported on keys');
};
protoOf(HashMapKeysDefault).e = function (element) {
  return this.a4(element);
};
protoOf(HashMapKeysDefault).m3 = function (element) {
  return this.z3_1.e1(element);
};
protoOf(HashMapKeysDefault).z = function (element) {
  if (!true)
    return false;
  return this.m3(element);
};
protoOf(HashMapKeysDefault).g = function () {
  var entryIterator = this.z3_1.g1().g();
  return new HashMapKeysDefault$iterator$1(entryIterator);
};
protoOf(HashMapKeysDefault).j = function () {
  return this.z3_1.j();
};
protoOf(HashMapKeysDefault).x1 = function () {
  return this.z3_1.x1();
};
function HashSet_init_$Init$(map, $this) {
  AbstractMutableSet.call($this);
  HashSet.call($this);
  $this.b4_1 = map;
  return $this;
}
function HashSet_init_$Init$_0($this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
  return $this;
}
function HashSet_init_$Create$() {
  return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
}
function HashSet_init_$Init$_1(elements, $this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$_0(elements.j()), $this);
  var _iterator__ex2g4s = elements.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    $this.b4_1.v2(element, true);
  }
  return $this;
}
function HashSet_init_$Init$_2(initialCapacity, loadFactor, $this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$_1(initialCapacity, loadFactor), $this);
  return $this;
}
function HashSet_init_$Init$_3(initialCapacity, $this) {
  HashSet_init_$Init$_2(initialCapacity, 1.0, $this);
  return $this;
}
function HashSet_init_$Create$_0(initialCapacity) {
  return HashSet_init_$Init$_3(initialCapacity, objectCreate(protoOf(HashSet)));
}
protoOf(HashSet).e = function (element) {
  return this.b4_1.v2(element, true) == null;
};
protoOf(HashSet).z = function (element) {
  return this.b4_1.m3(element);
};
protoOf(HashSet).o = function () {
  return this.b4_1.j() === 0;
};
protoOf(HashSet).g = function () {
  return this.b4_1.p3();
};
protoOf(HashSet).j = function () {
  return this.b4_1.j();
};
function HashSet() {
}
function computeHashSize($this, capacity) {
  return takeHighestOneBit(imul_0(coerceAtLeast_0(capacity, 1), 3));
}
function computeShift($this, hashSize) {
  // Inline function 'kotlin.countLeadingZeroBits' call
  return clz32(hashSize) + 1 | 0;
}
function checkForComodification($this) {
  if (!($this.m4_1.j4_1 === $this.o4_1))
    throw ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
}
function InternalHashMap_init_$Init$($this) {
  InternalHashMap_init_$Init$_0(8, $this);
  return $this;
}
function InternalHashMap_init_$Create$() {
  return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
  InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_2, initialCapacity)), 2, 0);
  return $this;
}
function InternalHashMap_init_$Create$_0(initialCapacity) {
  return InternalHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
  InternalHashMap_init_$Init$_0(initialCapacity, $this);
  // Inline function 'kotlin.require' call
  if (!(loadFactor > 0)) {
    var message = 'Non-positive load factor: ' + loadFactor;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return $this;
}
function InternalHashMap_init_$Create$_1(initialCapacity, loadFactor) {
  return InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
}
function _get_capacity__a9k9f3($this) {
  return $this.c4_1.length;
}
function _get_hashSize__tftcho($this) {
  return $this.f4_1.length;
}
function registerModification($this) {
  $this.j4_1 = $this.j4_1 + 1 | 0;
}
function ensureExtraCapacity($this, n) {
  if (shouldCompact($this, n)) {
    compact($this, true);
  } else {
    ensureCapacity($this, $this.h4_1 + n | 0);
  }
}
function shouldCompact($this, extraCapacity) {
  var spareCapacity = _get_capacity__a9k9f3($this) - $this.h4_1 | 0;
  var gaps = $this.h4_1 - $this.j() | 0;
  return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
}
function ensureCapacity($this, minCapacity) {
  if (minCapacity < 0)
    throw RuntimeException_init_$Create$_0('too many elements');
  if (minCapacity > _get_capacity__a9k9f3($this)) {
    var newSize = Companion_instance_4.p4(_get_capacity__a9k9f3($this), minCapacity);
    $this.c4_1 = copyOfUninitializedElements($this.c4_1, newSize);
    var tmp = $this;
    var tmp0_safe_receiver = $this.d4_1;
    tmp.d4_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
    $this.e4_1 = copyOf($this.e4_1, newSize);
    var newHashSize = computeHashSize(Companion_instance_2, newSize);
    if (newHashSize > _get_hashSize__tftcho($this)) {
      rehash($this, newHashSize);
    }
  }
}
function allocateValuesArray($this) {
  var curValuesArray = $this.d4_1;
  if (!(curValuesArray == null))
    return curValuesArray;
  var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
  $this.d4_1 = newValuesArray;
  return newValuesArray;
}
function hash($this, key) {
  return key == null ? 0 : imul_0(hashCode_0(key), -1640531527) >>> $this.i4_1 | 0;
}
function compact($this, updateHashArray) {
  var i = 0;
  var j = 0;
  var valuesArray = $this.d4_1;
  while (i < $this.h4_1) {
    var hash = $this.e4_1[i];
    if (hash >= 0) {
      $this.c4_1[j] = $this.c4_1[i];
      if (!(valuesArray == null)) {
        valuesArray[j] = valuesArray[i];
      }
      if (updateHashArray) {
        $this.e4_1[j] = hash;
        $this.f4_1[hash] = j + 1 | 0;
      }
      j = j + 1 | 0;
    }
    i = i + 1 | 0;
  }
  resetRange($this.c4_1, j, $this.h4_1);
  if (valuesArray == null)
    null;
  else {
    resetRange(valuesArray, j, $this.h4_1);
  }
  $this.h4_1 = j;
}
function rehash($this, newHashSize) {
  registerModification($this);
  if ($this.h4_1 > $this.k4_1) {
    compact($this, false);
  }
  $this.f4_1 = new Int32Array(newHashSize);
  $this.i4_1 = computeShift(Companion_instance_2, newHashSize);
  var i = 0;
  while (i < $this.h4_1) {
    var _unary__edvuaz = i;
    i = _unary__edvuaz + 1 | 0;
    if (!putRehash($this, _unary__edvuaz)) {
      throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
    }
  }
}
function putRehash($this, i) {
  var hash_0 = hash($this, $this.c4_1[i]);
  var probesLeft = $this.g4_1;
  while (true) {
    var index = $this.f4_1[hash_0];
    if (index === 0) {
      $this.f4_1[hash_0] = i + 1 | 0;
      $this.e4_1[i] = hash_0;
      return true;
    }
    probesLeft = probesLeft - 1 | 0;
    if (probesLeft < 0)
      return false;
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
  }
}
function findKey($this, key) {
  var hash_0 = hash($this, key);
  var probesLeft = $this.g4_1;
  while (true) {
    var index = $this.f4_1[hash_0];
    if (index === 0)
      return -1;
    if (equals($this.c4_1[index - 1 | 0], key))
      return index - 1 | 0;
    probesLeft = probesLeft - 1 | 0;
    if (probesLeft < 0)
      return -1;
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
  }
}
function addKey($this, key) {
  $this.q3();
  retry: while (true) {
    var hash_0 = hash($this, key);
    var tentativeMaxProbeDistance = coerceAtMost_0(imul_0($this.g4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
    var probeDistance = 0;
    while (true) {
      var index = $this.f4_1[hash_0];
      if (index === 0) {
        if ($this.h4_1 >= _get_capacity__a9k9f3($this)) {
          ensureExtraCapacity($this, 1);
          continue retry;
        }
        var _unary__edvuaz = $this.h4_1;
        $this.h4_1 = _unary__edvuaz + 1 | 0;
        var putIndex = _unary__edvuaz;
        $this.c4_1[putIndex] = key;
        $this.e4_1[putIndex] = hash_0;
        $this.f4_1[hash_0] = putIndex + 1 | 0;
        $this.k4_1 = $this.k4_1 + 1 | 0;
        registerModification($this);
        if (probeDistance > $this.g4_1)
          $this.g4_1 = probeDistance;
        return putIndex;
      }
      if (equals($this.c4_1[index - 1 | 0], key)) {
        return -index | 0;
      }
      probeDistance = probeDistance + 1 | 0;
      if (probeDistance > tentativeMaxProbeDistance) {
        rehash($this, imul_0(_get_hashSize__tftcho($this), 2));
        continue retry;
      }
      var _unary__edvuaz_0 = hash_0;
      hash_0 = _unary__edvuaz_0 - 1 | 0;
      if (_unary__edvuaz_0 === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
}
function removeEntryAt($this, index) {
  resetAt($this.c4_1, index);
  var tmp0_safe_receiver = $this.d4_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    resetAt(tmp0_safe_receiver, index);
  }
  removeHashAt($this, $this.e4_1[index]);
  $this.e4_1[index] = -1;
  $this.k4_1 = $this.k4_1 - 1 | 0;
  registerModification($this);
}
function removeHashAt($this, removedHash) {
  var hash_0 = removedHash;
  var hole = removedHash;
  var probeDistance = 0;
  while (true) {
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    var index = $this.f4_1[hash_0];
    probeDistance = probeDistance + 1 | 0;
    if (probeDistance > $this.g4_1) {
      $this.f4_1[hole] = 0;
      return Unit_instance;
    }
    if (index === 0) {
      $this.f4_1[hole] = 0;
      return Unit_instance;
    }
    var otherHash = hash($this, $this.c4_1[index - 1 | 0]);
    if (((otherHash - hash_0 | 0) & (_get_hashSize__tftcho($this) - 1 | 0)) >= probeDistance) {
      $this.f4_1[hole] = index;
      $this.e4_1[index - 1 | 0] = hole;
      hole = hash_0;
      probeDistance = 0;
    }
  }
}
function contentEquals($this, other) {
  return $this.k4_1 === other.j() && $this.x3(other.g1());
}
function Companion_2() {
  this.q4_1 = -1640531527;
  this.r4_1 = 8;
  this.s4_1 = 2;
  this.t4_1 = -1;
}
var Companion_instance_2;
function Companion_getInstance_2() {
  return Companion_instance_2;
}
function Itr(map) {
  this.u4_1 = map;
  this.v4_1 = 0;
  this.w4_1 = -1;
  this.x4_1 = this.u4_1.j4_1;
  this.y4();
}
protoOf(Itr).y4 = function () {
  while (this.v4_1 < this.u4_1.h4_1 && this.u4_1.e4_1[this.v4_1] < 0) {
    this.v4_1 = this.v4_1 + 1 | 0;
  }
};
protoOf(Itr).h = function () {
  return this.v4_1 < this.u4_1.h4_1;
};
protoOf(Itr).b2 = function () {
  this.z4();
  // Inline function 'kotlin.check' call
  if (!!(this.w4_1 === -1)) {
    var message = 'Call next() before removing element from the iterator.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  this.u4_1.q3();
  removeEntryAt(this.u4_1, this.w4_1);
  this.w4_1 = -1;
  this.x4_1 = this.u4_1.j4_1;
};
protoOf(Itr).z4 = function () {
  if (!(this.u4_1.j4_1 === this.x4_1))
    throw ConcurrentModificationException_init_$Create$();
};
function KeysItr(map) {
  Itr.call(this, map);
}
protoOf(KeysItr).i = function () {
  this.z4();
  if (this.v4_1 >= this.u4_1.h4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.v4_1;
  this.v4_1 = _unary__edvuaz + 1 | 0;
  tmp.w4_1 = _unary__edvuaz;
  var result = this.u4_1.c4_1[this.w4_1];
  this.y4();
  return result;
};
function EntriesItr(map) {
  Itr.call(this, map);
}
protoOf(EntriesItr).i = function () {
  this.z4();
  if (this.v4_1 >= this.u4_1.h4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.v4_1;
  this.v4_1 = _unary__edvuaz + 1 | 0;
  tmp.w4_1 = _unary__edvuaz;
  var result = new EntryRef(this.u4_1, this.w4_1);
  this.y4();
  return result;
};
protoOf(EntriesItr).i5 = function () {
  if (this.v4_1 >= this.u4_1.h4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.v4_1;
  this.v4_1 = _unary__edvuaz + 1 | 0;
  tmp.w4_1 = _unary__edvuaz;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.u4_1.c4_1[this.w4_1];
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
  var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = ensureNotNull(this.u4_1.d4_1)[this.w4_1];
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
  var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  this.y4();
  return result;
};
protoOf(EntriesItr).j5 = function (sb) {
  if (this.v4_1 >= this.u4_1.h4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.v4_1;
  this.v4_1 = _unary__edvuaz + 1 | 0;
  tmp.w4_1 = _unary__edvuaz;
  var key = this.u4_1.c4_1[this.w4_1];
  if (equals(key, this.u4_1))
    sb.m5('(this Map)');
  else
    sb.l5(key);
  sb.n5(_Char___init__impl__6a9atx(61));
  var value = ensureNotNull(this.u4_1.d4_1)[this.w4_1];
  if (equals(value, this.u4_1))
    sb.m5('(this Map)');
  else
    sb.l5(value);
  this.y4();
};
function EntryRef(map, index) {
  this.m4_1 = map;
  this.n4_1 = index;
  this.o4_1 = this.m4_1.j4_1;
}
protoOf(EntryRef).c1 = function () {
  checkForComodification(this);
  return this.m4_1.c4_1[this.n4_1];
};
protoOf(EntryRef).d1 = function () {
  checkForComodification(this);
  return ensureNotNull(this.m4_1.d4_1)[this.n4_1];
};
protoOf(EntryRef).equals = function (other) {
  var tmp;
  var tmp_0;
  if (!(other == null) ? isInterface(other, Entry) : false) {
    tmp_0 = equals(other.c1(), this.c1());
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = equals(other.d1(), this.d1());
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EntryRef).hashCode = function () {
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.c1();
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
  var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = this.d1();
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
  return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
};
protoOf(EntryRef).toString = function () {
  return toString_0(this.c1()) + '=' + toString_0(this.d1());
};
function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
  this.c4_1 = keysArray;
  this.d4_1 = valuesArray;
  this.e4_1 = presenceArray;
  this.f4_1 = hashArray;
  this.g4_1 = maxProbeDistance;
  this.h4_1 = length;
  this.i4_1 = computeShift(Companion_instance_2, _get_hashSize__tftcho(this));
  this.j4_1 = 0;
  this.k4_1 = 0;
  this.l4_1 = false;
}
protoOf(InternalHashMap).j = function () {
  return this.k4_1;
};
protoOf(InternalHashMap).f1 = function (key) {
  var index = findKey(this, key);
  if (index < 0)
    return null;
  return ensureNotNull(this.d4_1)[index];
};
protoOf(InternalHashMap).m3 = function (key) {
  return findKey(this, key) >= 0;
};
protoOf(InternalHashMap).v2 = function (key, value) {
  var index = addKey(this, key);
  var valuesArray = allocateValuesArray(this);
  if (index < 0) {
    var oldValue = valuesArray[(-index | 0) - 1 | 0];
    valuesArray[(-index | 0) - 1 | 0] = value;
    return oldValue;
  } else {
    valuesArray[index] = value;
    return null;
  }
};
protoOf(InternalHashMap).n3 = function (key) {
  this.q3();
  var index = findKey(this, key);
  if (index < 0)
    return null;
  var oldValue = ensureNotNull(this.d4_1)[index];
  removeEntryAt(this, index);
  return oldValue;
};
protoOf(InternalHashMap).equals = function (other) {
  var tmp;
  if (other === this) {
    tmp = true;
  } else {
    var tmp_0;
    if (!(other == null) ? isInterface(other, KtMap) : false) {
      tmp_0 = contentEquals(this, other);
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  }
  return tmp;
};
protoOf(InternalHashMap).hashCode = function () {
  var result = 0;
  var it = this.t3();
  while (it.h()) {
    result = result + it.i5() | 0;
  }
  return result;
};
protoOf(InternalHashMap).toString = function () {
  var sb = StringBuilder_init_$Create$(2 + imul_0(this.k4_1, 3) | 0);
  sb.m5('{');
  var i = 0;
  var it = this.t3();
  while (it.h()) {
    if (i > 0) {
      sb.m5(', ');
    }
    it.j5(sb);
    i = i + 1 | 0;
  }
  sb.m5('}');
  return sb.toString();
};
protoOf(InternalHashMap).q3 = function () {
  if (this.l4_1)
    throw UnsupportedOperationException_init_$Create$();
};
protoOf(InternalHashMap).w3 = function (entry) {
  var index = findKey(this, entry.c1());
  if (index < 0)
    return false;
  return equals(ensureNotNull(this.d4_1)[index], entry.d1());
};
protoOf(InternalHashMap).o5 = function (entry) {
  return this.w3(isInterface(entry, Entry) ? entry : THROW_CCE());
};
protoOf(InternalHashMap).p3 = function () {
  return new KeysItr(this);
};
protoOf(InternalHashMap).t3 = function () {
  return new EntriesItr(this);
};
function InternalMap() {
}
function LinkedHashMap_init_$Init$($this) {
  HashMap_init_$Init$_0($this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$() {
  return LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
}
function LinkedHashMap_init_$Init$_0(initialCapacity, $this) {
  HashMap_init_$Init$_2(initialCapacity, $this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$_0(initialCapacity) {
  return LinkedHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(LinkedHashMap)));
}
protoOf(LinkedHashMap).x1 = function () {
  return this.k3_1.q3();
};
function LinkedHashMap() {
}
function LinkedHashSet_init_$Init$($this) {
  HashSet_init_$Init$_0($this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Create$() {
  return LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
}
function LinkedHashSet_init_$Init$_0(elements, $this) {
  HashSet_init_$Init$_1(elements, $this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Create$_0(elements) {
  return LinkedHashSet_init_$Init$_0(elements, objectCreate(protoOf(LinkedHashSet)));
}
function LinkedHashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
  HashSet_init_$Init$_2(initialCapacity, loadFactor, $this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Init$_2(initialCapacity, $this) {
  LinkedHashSet_init_$Init$_1(initialCapacity, 1.0, $this);
  return $this;
}
function LinkedHashSet_init_$Create$_1(initialCapacity) {
  return LinkedHashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
}
protoOf(LinkedHashSet).x1 = function () {
  return this.b4_1.q3();
};
function LinkedHashSet() {
}
function RandomAccess() {
}
function UnsupportedOperationException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  UnsupportedOperationException.call($this);
  return $this;
}
function UnsupportedOperationException_init_$Create$() {
  var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
  captureStack(tmp, UnsupportedOperationException_init_$Create$);
  return tmp;
}
function UnsupportedOperationException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  UnsupportedOperationException.call($this);
  return $this;
}
function UnsupportedOperationException_init_$Create$_0(message) {
  var tmp = UnsupportedOperationException_init_$Init$_0(message, objectCreate(protoOf(UnsupportedOperationException)));
  captureStack(tmp, UnsupportedOperationException_init_$Create$_0);
  return tmp;
}
function UnsupportedOperationException() {
  captureStack(this, UnsupportedOperationException);
}
function IllegalStateException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IllegalStateException.call($this);
  return $this;
}
function IllegalStateException_init_$Create$() {
  var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
  captureStack(tmp, IllegalStateException_init_$Create$);
  return tmp;
}
function IllegalStateException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IllegalStateException.call($this);
  return $this;
}
function IllegalStateException_init_$Create$_0(message) {
  var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
  captureStack(tmp, IllegalStateException_init_$Create$_0);
  return tmp;
}
function IllegalStateException() {
  captureStack(this, IllegalStateException);
}
function IllegalArgumentException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IllegalArgumentException.call($this);
  return $this;
}
function IllegalArgumentException_init_$Create$() {
  var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
  captureStack(tmp, IllegalArgumentException_init_$Create$);
  return tmp;
}
function IllegalArgumentException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IllegalArgumentException.call($this);
  return $this;
}
function IllegalArgumentException_init_$Create$_0(message) {
  var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
  captureStack(tmp, IllegalArgumentException_init_$Create$_0);
  return tmp;
}
function IllegalArgumentException() {
  captureStack(this, IllegalArgumentException);
}
function RuntimeException_init_$Init$($this) {
  Exception_init_$Init$($this);
  RuntimeException.call($this);
  return $this;
}
function RuntimeException_init_$Create$() {
  var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
  captureStack(tmp, RuntimeException_init_$Create$);
  return tmp;
}
function RuntimeException_init_$Init$_0(message, $this) {
  Exception_init_$Init$_0(message, $this);
  RuntimeException.call($this);
  return $this;
}
function RuntimeException_init_$Create$_0(message) {
  var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
  captureStack(tmp, RuntimeException_init_$Create$_0);
  return tmp;
}
function RuntimeException() {
  captureStack(this, RuntimeException);
}
function Exception_init_$Init$($this) {
  extendThrowable($this);
  Exception.call($this);
  return $this;
}
function Exception_init_$Create$() {
  var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
  captureStack(tmp, Exception_init_$Create$);
  return tmp;
}
function Exception_init_$Init$_0(message, $this) {
  extendThrowable($this, message);
  Exception.call($this);
  return $this;
}
function Exception_init_$Create$_0(message) {
  var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
  captureStack(tmp, Exception_init_$Create$_0);
  return tmp;
}
function Exception() {
  captureStack(this, Exception);
}
function NoSuchElementException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NoSuchElementException.call($this);
  return $this;
}
function NoSuchElementException_init_$Create$() {
  var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
  captureStack(tmp, NoSuchElementException_init_$Create$);
  return tmp;
}
function NoSuchElementException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  NoSuchElementException.call($this);
  return $this;
}
function NoSuchElementException_init_$Create$_0(message) {
  var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
  captureStack(tmp, NoSuchElementException_init_$Create$_0);
  return tmp;
}
function NoSuchElementException() {
  captureStack(this, NoSuchElementException);
}
function IndexOutOfBoundsException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IndexOutOfBoundsException.call($this);
  return $this;
}
function IndexOutOfBoundsException_init_$Create$() {
  var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
  captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
  return tmp;
}
function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IndexOutOfBoundsException.call($this);
  return $this;
}
function IndexOutOfBoundsException_init_$Create$_0(message) {
  var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
  captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
  return tmp;
}
function IndexOutOfBoundsException() {
  captureStack(this, IndexOutOfBoundsException);
}
function UninitializedPropertyAccessException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  UninitializedPropertyAccessException.call($this);
  return $this;
}
function UninitializedPropertyAccessException_init_$Create$() {
  var tmp = UninitializedPropertyAccessException_init_$Init$(objectCreate(protoOf(UninitializedPropertyAccessException)));
  captureStack(tmp, UninitializedPropertyAccessException_init_$Create$);
  return tmp;
}
function UninitializedPropertyAccessException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  UninitializedPropertyAccessException.call($this);
  return $this;
}
function UninitializedPropertyAccessException_init_$Create$_0(message) {
  var tmp = UninitializedPropertyAccessException_init_$Init$_0(message, objectCreate(protoOf(UninitializedPropertyAccessException)));
  captureStack(tmp, UninitializedPropertyAccessException_init_$Create$_0);
  return tmp;
}
function UninitializedPropertyAccessException() {
  captureStack(this, UninitializedPropertyAccessException);
}
function NumberFormatException_init_$Init$($this) {
  IllegalArgumentException_init_$Init$($this);
  NumberFormatException.call($this);
  return $this;
}
function NumberFormatException_init_$Create$() {
  var tmp = NumberFormatException_init_$Init$(objectCreate(protoOf(NumberFormatException)));
  captureStack(tmp, NumberFormatException_init_$Create$);
  return tmp;
}
function NumberFormatException_init_$Init$_0(message, $this) {
  IllegalArgumentException_init_$Init$_0(message, $this);
  NumberFormatException.call($this);
  return $this;
}
function NumberFormatException_init_$Create$_0(message) {
  var tmp = NumberFormatException_init_$Init$_0(message, objectCreate(protoOf(NumberFormatException)));
  captureStack(tmp, NumberFormatException_init_$Create$_0);
  return tmp;
}
function NumberFormatException() {
  captureStack(this, NumberFormatException);
}
function ArithmeticException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ArithmeticException.call($this);
  return $this;
}
function ArithmeticException_init_$Create$() {
  var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
  captureStack(tmp, ArithmeticException_init_$Create$);
  return tmp;
}
function ArithmeticException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  ArithmeticException.call($this);
  return $this;
}
function ArithmeticException_init_$Create$_0(message) {
  var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
  captureStack(tmp, ArithmeticException_init_$Create$_0);
  return tmp;
}
function ArithmeticException() {
  captureStack(this, ArithmeticException);
}
function ConcurrentModificationException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ConcurrentModificationException.call($this);
  return $this;
}
function ConcurrentModificationException_init_$Create$() {
  var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
  captureStack(tmp, ConcurrentModificationException_init_$Create$);
  return tmp;
}
function ConcurrentModificationException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  ConcurrentModificationException.call($this);
  return $this;
}
function ConcurrentModificationException_init_$Create$_0(message) {
  var tmp = ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
  captureStack(tmp, ConcurrentModificationException_init_$Create$_0);
  return tmp;
}
function ConcurrentModificationException() {
  captureStack(this, ConcurrentModificationException);
}
function NullPointerException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NullPointerException.call($this);
  return $this;
}
function NullPointerException_init_$Create$() {
  var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
  captureStack(tmp, NullPointerException_init_$Create$);
  return tmp;
}
function NullPointerException() {
  captureStack(this, NullPointerException);
}
function ClassCastException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ClassCastException.call($this);
  return $this;
}
function ClassCastException_init_$Create$() {
  var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
  captureStack(tmp, ClassCastException_init_$Create$);
  return tmp;
}
function ClassCastException() {
  captureStack(this, ClassCastException);
}
function lazy(initializer) {
  return new UnsafeLazyImpl(initializer);
}
function fillFrom(src, dst) {
  var srcLen = src.length;
  var dstLen = dst.length;
  var index = 0;
  // Inline function 'kotlin.js.unsafeCast' call
  var arr = dst;
  while (index < srcLen && index < dstLen) {
    var tmp = index;
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    arr[tmp] = src[_unary__edvuaz];
  }
  return dst;
}
function arrayCopyResize(source, newSize, defaultValue) {
  // Inline function 'kotlin.js.unsafeCast' call
  var result = source.slice(0, newSize);
  // Inline function 'kotlin.copyArrayType' call
  if (source.$type$ !== undefined) {
    result.$type$ = source.$type$;
  }
  var index = source.length;
  if (newSize > index) {
    // Inline function 'kotlin.js.asDynamic' call
    result.length = newSize;
    while (index < newSize) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = defaultValue;
    }
  }
  return result;
}
function abs_0(n) {
  return n < 0 ? -n | 0 : n;
}
function round(x) {
  if (!(x % 0.5 === 0.0)) {
    return Math.round(x);
  }
  // Inline function 'kotlin.math.floor' call
  var floor = Math.floor(x);
  var tmp;
  if (floor % 2 === 0.0) {
    tmp = floor;
  } else {
    // Inline function 'kotlin.math.ceil' call
    tmp = Math.ceil(x);
  }
  return tmp;
}
function roundToInt(_this__u8e3s4) {
  var tmp;
  if (isNaN_0(_this__u8e3s4)) {
    throw IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
  } else if (_this__u8e3s4 > 2147483647) {
    tmp = 2147483647;
  } else if (_this__u8e3s4 < -2147483648) {
    tmp = -2147483648;
  } else {
    tmp = numberToInt(Math.round(_this__u8e3s4));
  }
  return tmp;
}
var INV_2_26;
var INV_2_53;
function defaultPlatformRandom() {
  _init_properties_PlatformRandom_kt__6kjv62();
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp$ret$0 = Math.random() * Math.pow(2, 32) | 0;
  return Random_0(tmp$ret$0);
}
var properties_initialized_PlatformRandom_kt_uibhw8;
function _init_properties_PlatformRandom_kt__6kjv62() {
  if (!properties_initialized_PlatformRandom_kt_uibhw8) {
    properties_initialized_PlatformRandom_kt_uibhw8 = true;
    // Inline function 'kotlin.math.pow' call
    INV_2_26 = Math.pow(2.0, -26);
    // Inline function 'kotlin.math.pow' call
    INV_2_53 = Math.pow(2.0, -53);
  }
}
function PrimitiveKClassImpl(jClass, givenSimpleName, isInstanceFunction) {
  KClassImpl.call(this);
  this.y5_1 = jClass;
  this.z5_1 = givenSimpleName;
  this.a6_1 = isInstanceFunction;
}
protoOf(PrimitiveKClassImpl).b6 = function () {
  return this.y5_1;
};
protoOf(PrimitiveKClassImpl).equals = function (other) {
  if (!(other instanceof PrimitiveKClassImpl))
    return false;
  return protoOf(KClassImpl).equals.call(this, other) && this.z5_1 === other.z5_1;
};
protoOf(PrimitiveKClassImpl).c6 = function () {
  return this.z5_1;
};
function KClassImpl() {
}
protoOf(KClassImpl).equals = function (other) {
  var tmp;
  if (other instanceof NothingKClassImpl) {
    tmp = false;
  } else {
    if (other instanceof KClassImpl) {
      tmp = equals(this.b6(), other.b6());
    } else {
      tmp = false;
    }
  }
  return tmp;
};
protoOf(KClassImpl).hashCode = function () {
  var tmp0_safe_receiver = this.c6();
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getStringHashCode(tmp0_safe_receiver);
  return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
};
protoOf(KClassImpl).toString = function () {
  return 'class ' + this.c6();
};
function NothingKClassImpl() {
}
function KProperty1() {
}
function StringBuilder_init_$Init$(capacity, $this) {
  StringBuilder_init_$Init$_0($this);
  return $this;
}
function StringBuilder_init_$Create$(capacity) {
  return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
}
function StringBuilder_init_$Init$_0($this) {
  StringBuilder.call($this, '');
  return $this;
}
function StringBuilder_init_$Create$_0() {
  return StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
}
function StringBuilder(content) {
  this.k5_1 = content;
}
protoOf(StringBuilder).a = function () {
  // Inline function 'kotlin.js.asDynamic' call
  return this.k5_1.length;
};
protoOf(StringBuilder).b = function (index) {
  // Inline function 'kotlin.text.getOrElse' call
  var this_0 = this.k5_1;
  var tmp;
  if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
    tmp = charSequenceGet(this_0, index);
  } else {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
  }
  return tmp;
};
protoOf(StringBuilder).c = function (startIndex, endIndex) {
  return substring(this.k5_1, startIndex, endIndex);
};
protoOf(StringBuilder).n5 = function (value) {
  this.k5_1 = this.k5_1 + toString(value);
  return this;
};
protoOf(StringBuilder).f = function (value) {
  this.k5_1 = this.k5_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).d6 = function (value, startIndex, endIndex) {
  return this.e6(value == null ? 'null' : value, startIndex, endIndex);
};
protoOf(StringBuilder).l5 = function (value) {
  this.k5_1 = this.k5_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).m5 = function (value) {
  var tmp = this;
  var tmp_0 = this.k5_1;
  tmp.k5_1 = tmp_0 + (value == null ? 'null' : value);
  return this;
};
protoOf(StringBuilder).toString = function () {
  return this.k5_1;
};
protoOf(StringBuilder).e6 = function (value, startIndex, endIndex) {
  var stringCsq = toString_1(value);
  Companion_instance_4.f6(startIndex, endIndex, stringCsq.length);
  this.k5_1 = this.k5_1 + substring(stringCsq, startIndex, endIndex);
  return this;
};
function uppercaseChar(_this__u8e3s4) {
  // Inline function 'kotlin.text.uppercase' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  var uppercase = toString(_this__u8e3s4).toUpperCase();
  return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
}
function isWhitespace(_this__u8e3s4) {
  return isWhitespaceImpl(_this__u8e3s4);
}
function checkRadix(radix) {
  if (!(2 <= radix ? radix <= 36 : false)) {
    throw IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
  }
  return radix;
}
function toString_2(_this__u8e3s4, radix) {
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.toString(checkRadix(radix));
}
function toDoubleOrNull(_this__u8e3s4) {
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.takeIf' call
  var this_0 = +_this__u8e3s4;
  var tmp;
  if (!(isNaN_0(this_0) && !isNaN_1(_this__u8e3s4) || (this_0 === 0.0 && isBlank(_this__u8e3s4)))) {
    tmp = this_0;
  } else {
    tmp = null;
  }
  return tmp;
}
function digitOf(char, radix) {
  // Inline function 'kotlin.let' call
  var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
  return it >= radix ? -1 : it;
}
function toDouble(_this__u8e3s4) {
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.also' call
  var this_0 = +_this__u8e3s4;
  if (isNaN_0(this_0) && !isNaN_1(_this__u8e3s4) || (this_0 === 0.0 && isBlank(_this__u8e3s4))) {
    numberFormatError(_this__u8e3s4);
  }
  return this_0;
}
function isNaN_1(_this__u8e3s4) {
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  switch (_this__u8e3s4.toLowerCase()) {
    case 'nan':
    case '+nan':
    case '-nan':
      return true;
    default:
      return false;
  }
}
function Regex_init_$Init$(pattern, $this) {
  Regex.call($this, pattern, emptySet());
  return $this;
}
function Regex_init_$Create$(pattern) {
  return Regex_init_$Init$(pattern, objectCreate(protoOf(Regex)));
}
function Companion_3() {
  Companion_instance_3 = this;
  this.g6_1 = new RegExp('[\\\\^$*+?.()|[\\]{}]', 'g');
  this.h6_1 = new RegExp('[\\\\$]', 'g');
  this.i6_1 = new RegExp('\\$', 'g');
}
var Companion_instance_3;
function Companion_getInstance_3() {
  if (Companion_instance_3 == null)
    new Companion_3();
  return Companion_instance_3;
}
function Regex(pattern, options) {
  Companion_getInstance_3();
  this.j6_1 = pattern;
  this.k6_1 = toSet_0(options);
  this.l6_1 = new RegExp(pattern, toFlags(options, 'gu'));
  this.m6_1 = null;
  this.n6_1 = null;
}
protoOf(Regex).o6 = function (input, startIndex) {
  if (startIndex < 0 || startIndex > charSequenceLength(input)) {
    throw IndexOutOfBoundsException_init_$Create$_0('Start index out of bounds: ' + startIndex + ', input length: ' + charSequenceLength(input));
  }
  return findNext(this.l6_1, toString_1(input), startIndex, this.l6_1);
};
protoOf(Regex).p6 = function (input, startIndex, $super) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  return $super === VOID ? this.o6(input, startIndex) : $super.o6.call(this, input, startIndex);
};
protoOf(Regex).q6 = function (input, transform) {
  var match = this.p6(input);
  if (match == null)
    return toString_1(input);
  var lastStart = 0;
  var length = charSequenceLength(input);
  var sb = StringBuilder_init_$Create$(length);
  do {
    var foundMatch = ensureNotNull(match);
    sb.d6(input, lastStart, foundMatch.r6().s());
    sb.f(transform(foundMatch));
    lastStart = foundMatch.r6().r() + 1 | 0;
    match = foundMatch.i();
  }
   while (lastStart < length && !(match == null));
  if (lastStart < length) {
    sb.d6(input, lastStart, length);
  }
  return sb.toString();
};
protoOf(Regex).toString = function () {
  return this.l6_1.toString();
};
function toFlags(_this__u8e3s4, prepend) {
  return joinToString_0(_this__u8e3s4, '', prepend, VOID, VOID, VOID, toFlags$lambda);
}
function findNext(_this__u8e3s4, input, from, nextPattern) {
  _this__u8e3s4.lastIndex = from;
  var match = _this__u8e3s4.exec(input);
  if (match == null)
    return null;
  var range = numberRangeToNumber(match.index, _this__u8e3s4.lastIndex - 1 | 0);
  return new findNext$1(range, match, nextPattern, input);
}
function MatchGroup(value) {
  this.v6_1 = value;
}
protoOf(MatchGroup).toString = function () {
  return 'MatchGroup(value=' + this.v6_1 + ')';
};
protoOf(MatchGroup).hashCode = function () {
  return getStringHashCode(this.v6_1);
};
protoOf(MatchGroup).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof MatchGroup))
    return false;
  if (!(this.v6_1 === other.v6_1))
    return false;
  return true;
};
function toFlags$lambda(it) {
  return it.y6_1;
}
function findNext$o$groups$o$iterator$lambda(this$0) {
  return function (it) {
    return this$0.n(it);
  };
}
function advanceToNextCharacter($this, index) {
  if (index < get_lastIndex_3($this.h7_1)) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var code1 = $this.h7_1.charCodeAt(index);
    if (55296 <= code1 ? code1 <= 56319 : false) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var code2 = $this.h7_1.charCodeAt(index + 1 | 0);
      if (56320 <= code2 ? code2 <= 57343 : false) {
        return index + 2 | 0;
      }
    }
  }
  return index + 1 | 0;
}
function findNext$1$groups$1($match, this$0) {
  this.z6_1 = $match;
  this.a7_1 = this$0;
  AbstractCollection.call(this);
}
protoOf(findNext$1$groups$1).j = function () {
  return this.z6_1.length;
};
protoOf(findNext$1$groups$1).g = function () {
  var tmp = asSequence(get_indices_2(this));
  return map(tmp, findNext$o$groups$o$iterator$lambda(this)).g();
};
protoOf(findNext$1$groups$1).n = function (index) {
  // Inline function 'kotlin.js.get' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp0_safe_receiver = this.z6_1[index];
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = new MatchGroup(tmp0_safe_receiver);
  }
  return tmp;
};
function findNext$1$groupValues$1($match) {
  this.i7_1 = $match;
  AbstractList.call(this);
}
protoOf(findNext$1$groupValues$1).j = function () {
  return this.i7_1.length;
};
protoOf(findNext$1$groupValues$1).n = function (index) {
  // Inline function 'kotlin.js.get' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp0_elvis_lhs = this.i7_1[index];
  return tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
};
function findNext$1($range, $match, $nextPattern, $input) {
  this.e7_1 = $range;
  this.f7_1 = $match;
  this.g7_1 = $nextPattern;
  this.h7_1 = $input;
  this.b7_1 = $range;
  var tmp = this;
  tmp.c7_1 = new findNext$1$groups$1($match, this);
  this.d7_1 = null;
}
protoOf(findNext$1).r6 = function () {
  return this.b7_1;
};
protoOf(findNext$1).d1 = function () {
  // Inline function 'kotlin.js.get' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$0 = this.f7_1[0];
  return ensureNotNull(tmp$ret$0);
};
protoOf(findNext$1).j7 = function () {
  if (this.d7_1 == null) {
    var tmp = this;
    tmp.d7_1 = new findNext$1$groupValues$1(this.f7_1);
  }
  return ensureNotNull(this.d7_1);
};
protoOf(findNext$1).i = function () {
  return findNext(this.g7_1, this.h7_1, this.e7_1.o() ? advanceToNextCharacter(this, this.e7_1.s()) : this.e7_1.r() + 1 | 0, this.g7_1);
};
var STRING_CASE_INSENSITIVE_ORDER;
function substring(_this__u8e3s4, startIndex, endIndex) {
  _init_properties_stringJs_kt__bg7zye();
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.substring(startIndex, endIndex);
}
function substring_0(_this__u8e3s4, startIndex) {
  _init_properties_stringJs_kt__bg7zye();
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.substring(startIndex);
}
function compareTo_0(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  _init_properties_stringJs_kt__bg7zye();
  if (ignoreCase) {
    var n1 = _this__u8e3s4.length;
    var n2 = other.length;
    // Inline function 'kotlin.comparisons.minOf' call
    var min = Math.min(n1, n2);
    if (min === 0)
      return n1 - n2 | 0;
    var inductionVariable = 0;
    if (inductionVariable < min)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var thisChar = charCodeAt(_this__u8e3s4, index);
        var otherChar = charCodeAt(other, index);
        if (!(thisChar === otherChar)) {
          thisChar = uppercaseChar(thisChar);
          otherChar = uppercaseChar(otherChar);
          if (!(thisChar === otherChar)) {
            // Inline function 'kotlin.text.lowercaseChar' call
            // Inline function 'kotlin.text.lowercase' call
            var this_0 = thisChar;
            // Inline function 'kotlin.js.asDynamic' call
            // Inline function 'kotlin.js.unsafeCast' call
            var tmp$ret$2 = toString(this_0).toLowerCase();
            thisChar = charCodeAt(tmp$ret$2, 0);
            // Inline function 'kotlin.text.lowercaseChar' call
            // Inline function 'kotlin.text.lowercase' call
            var this_1 = otherChar;
            // Inline function 'kotlin.js.asDynamic' call
            // Inline function 'kotlin.js.unsafeCast' call
            var tmp$ret$6 = toString(this_1).toLowerCase();
            otherChar = charCodeAt(tmp$ret$6, 0);
            if (!(thisChar === otherChar)) {
              return Char__compareTo_impl_ypi4mb(thisChar, otherChar);
            }
          }
        }
      }
       while (inductionVariable < min);
    return n1 - n2 | 0;
  } else {
    return compareTo(_this__u8e3s4, other);
  }
}
function sam$kotlin_Comparator$0(function_0) {
  this.l7_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0).m7 = function (a, b) {
  return this.l7_1(a, b);
};
protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
  return this.m7(a, b);
};
protoOf(sam$kotlin_Comparator$0).r1 = function () {
  return this.l7_1;
};
protoOf(sam$kotlin_Comparator$0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.r1(), other.r1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0).hashCode = function () {
  return hashCode_0(this.r1());
};
function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
  _init_properties_stringJs_kt__bg7zye();
  return compareTo_0(a, b, true);
}
var properties_initialized_stringJs_kt_nta8o4;
function _init_properties_stringJs_kt__bg7zye() {
  if (!properties_initialized_stringJs_kt_nta8o4) {
    properties_initialized_stringJs_kt_nta8o4 = true;
    var tmp = STRING_CASE_INSENSITIVE_ORDER$lambda;
    STRING_CASE_INSENSITIVE_ORDER = new sam$kotlin_Comparator$0(tmp);
  }
}
function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
}
function AbstractCollection$toString$lambda(this$0) {
  return function (it) {
    return it === this$0 ? '(this Collection)' : toString_0(it);
  };
}
function AbstractCollection() {
}
protoOf(AbstractCollection).z = function (element) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(this, Collection)) {
      tmp = this.o();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = this.g();
    while (_iterator__ex2g4s.h()) {
      var element_0 = _iterator__ex2g4s.i();
      if (equals(element_0, element)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).b1 = function (elements) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(elements, Collection)) {
      tmp = elements.o();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = elements.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (!this.z(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).o = function () {
  return this.j() === 0;
};
protoOf(AbstractCollection).toString = function () {
  return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
};
protoOf(AbstractCollection).toArray = function () {
  return collectionToArray(this);
};
function IteratorImpl_0($outer) {
  this.o7_1 = $outer;
  this.n7_1 = 0;
}
protoOf(IteratorImpl_0).h = function () {
  return this.n7_1 < this.o7_1.j();
};
protoOf(IteratorImpl_0).i = function () {
  if (!this.h())
    throw NoSuchElementException_init_$Create$();
  var _unary__edvuaz = this.n7_1;
  this.n7_1 = _unary__edvuaz + 1 | 0;
  return this.o7_1.n(_unary__edvuaz);
};
function ListIteratorImpl_0($outer, index) {
  this.r7_1 = $outer;
  IteratorImpl_0.call(this, $outer);
  Companion_instance_4.i2(index, this.r7_1.j());
  this.n7_1 = index;
}
protoOf(ListIteratorImpl_0).j2 = function () {
  return this.n7_1 > 0;
};
protoOf(ListIteratorImpl_0).k2 = function () {
  if (!this.j2())
    throw NoSuchElementException_init_$Create$();
  this.n7_1 = this.n7_1 - 1 | 0;
  return this.r7_1.n(this.n7_1);
};
function Companion_4() {
  this.s1_1 = 2147483639;
}
protoOf(Companion_4).c3 = function (index, size) {
  if (index < 0 || index >= size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_4).i2 = function (index, size) {
  if (index < 0 || index > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_4).t1 = function (fromIndex, toIndex, size) {
  if (fromIndex < 0 || toIndex > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
  }
  if (fromIndex > toIndex) {
    throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
  }
};
protoOf(Companion_4).f6 = function (startIndex, endIndex, size) {
  if (startIndex < 0 || endIndex > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('startIndex: ' + startIndex + ', endIndex: ' + endIndex + ', size: ' + size);
  }
  if (startIndex > endIndex) {
    throw IllegalArgumentException_init_$Create$_0('startIndex: ' + startIndex + ' > endIndex: ' + endIndex);
  }
};
protoOf(Companion_4).p4 = function (oldCapacity, minCapacity) {
  var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
  if ((newCapacity - minCapacity | 0) < 0)
    newCapacity = minCapacity;
  if ((newCapacity - 2147483639 | 0) > 0)
    newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
  return newCapacity;
};
protoOf(Companion_4).o2 = function (c) {
  var hashCode = 1;
  var _iterator__ex2g4s = c.g();
  while (_iterator__ex2g4s.h()) {
    var e = _iterator__ex2g4s.i();
    var tmp = imul_0(31, hashCode);
    var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
    hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  return hashCode;
};
protoOf(Companion_4).n2 = function (c, other) {
  if (!(c.j() === other.j()))
    return false;
  var otherIterator = other.g();
  var _iterator__ex2g4s = c.g();
  while (_iterator__ex2g4s.h()) {
    var elem = _iterator__ex2g4s.i();
    var elemOther = otherIterator.i();
    if (!equals(elem, elemOther)) {
      return false;
    }
  }
  return true;
};
var Companion_instance_4;
function Companion_getInstance_4() {
  return Companion_instance_4;
}
function AbstractList() {
  AbstractCollection.call(this);
}
protoOf(AbstractList).g = function () {
  return new IteratorImpl_0(this);
};
protoOf(AbstractList).a1 = function (index) {
  return new ListIteratorImpl_0(this, index);
};
protoOf(AbstractList).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtList) : false))
    return false;
  return Companion_instance_4.n2(this, other);
};
protoOf(AbstractList).hashCode = function () {
  return Companion_instance_4.o2(this);
};
function toString_3($this, entry) {
  return toString_4($this, entry.c1()) + '=' + toString_4($this, entry.d1());
}
function toString_4($this, o) {
  return o === $this ? '(this Map)' : toString_0(o);
}
function implFindEntry($this, key) {
  var tmp0 = $this.g1();
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (equals(element.c1(), key)) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  return tmp$ret$0;
}
function Companion_5() {
}
var Companion_instance_5;
function Companion_getInstance_5() {
  return Companion_instance_5;
}
function AbstractMap$toString$lambda(this$0) {
  return function (it) {
    return toString_3(this$0, it);
  };
}
function AbstractMap() {
  this.w2_1 = null;
  this.x2_1 = null;
}
protoOf(AbstractMap).e1 = function (key) {
  return !(implFindEntry(this, key) == null);
};
protoOf(AbstractMap).y2 = function (entry) {
  if (!(!(entry == null) ? isInterface(entry, Entry) : false))
    return false;
  var key = entry.c1();
  var value = entry.d1();
  // Inline function 'kotlin.collections.get' call
  var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).f1(key);
  if (!equals(value, ourValue)) {
    return false;
  }
  var tmp;
  if (ourValue == null) {
    // Inline function 'kotlin.collections.containsKey' call
    tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).e1(key);
  } else {
    tmp = false;
  }
  if (tmp) {
    return false;
  }
  return true;
};
protoOf(AbstractMap).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtMap) : false))
    return false;
  if (!(this.j() === other.j()))
    return false;
  var tmp0 = other.g1();
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.o();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (!this.y2(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractMap).f1 = function (key) {
  var tmp0_safe_receiver = implFindEntry(this, key);
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.d1();
};
protoOf(AbstractMap).hashCode = function () {
  return hashCode_0(this.g1());
};
protoOf(AbstractMap).o = function () {
  return this.j() === 0;
};
protoOf(AbstractMap).j = function () {
  return this.g1().j();
};
protoOf(AbstractMap).toString = function () {
  var tmp = this.g1();
  return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
};
function Companion_6() {
}
protoOf(Companion_6).a3 = function (c) {
  var hashCode = 0;
  var _iterator__ex2g4s = c.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp = hashCode;
    var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
    hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  return hashCode;
};
protoOf(Companion_6).z2 = function (c, other) {
  if (!(c.j() === other.j()))
    return false;
  return c.b1(other);
};
var Companion_instance_6;
function Companion_getInstance_6() {
  return Companion_instance_6;
}
function ArrayDeque_init_$Init$($this) {
  AbstractMutableList.call($this);
  ArrayDeque.call($this);
  $this.u7_1 = Companion_getInstance_7().w7_1;
  return $this;
}
function ArrayDeque_init_$Create$() {
  return ArrayDeque_init_$Init$(objectCreate(protoOf(ArrayDeque)));
}
function ensureCapacity_0($this, minCapacity) {
  if (minCapacity < 0)
    throw IllegalStateException_init_$Create$_0('Deque is too big.');
  if (minCapacity <= $this.u7_1.length)
    return Unit_instance;
  if ($this.u7_1 === Companion_getInstance_7().w7_1) {
    var tmp = $this;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = coerceAtLeast_0(minCapacity, 10);
    tmp.u7_1 = Array(size);
    return Unit_instance;
  }
  var newCapacity = Companion_instance_4.p4($this.u7_1.length, minCapacity);
  copyElements($this, newCapacity);
}
function copyElements($this, newCapacity) {
  // Inline function 'kotlin.arrayOfNulls' call
  var newElements = Array(newCapacity);
  var tmp0 = $this.u7_1;
  var tmp6 = $this.t7_1;
  // Inline function 'kotlin.collections.copyInto' call
  var endIndex = $this.u7_1.length;
  arrayCopy(tmp0, newElements, 0, tmp6, endIndex);
  var tmp0_0 = $this.u7_1;
  var tmp4 = $this.u7_1.length - $this.t7_1 | 0;
  // Inline function 'kotlin.collections.copyInto' call
  var endIndex_0 = $this.t7_1;
  arrayCopy(tmp0_0, newElements, tmp4, 0, endIndex_0);
  $this.t7_1 = 0;
  $this.u7_1 = newElements;
}
function positiveMod($this, index) {
  return index >= $this.u7_1.length ? index - $this.u7_1.length | 0 : index;
}
function incremented($this, index) {
  return index === get_lastIndex_0($this.u7_1) ? 0 : index + 1 | 0;
}
function decremented($this, index) {
  return index === 0 ? get_lastIndex_0($this.u7_1) : index - 1 | 0;
}
function copyCollectionElements($this, internalIndex, elements) {
  var iterator = elements.g();
  var inductionVariable = internalIndex;
  var last = $this.u7_1.length;
  if (inductionVariable < last)
    $l$loop: do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!iterator.h())
        break $l$loop;
      $this.u7_1[index] = iterator.i();
    }
     while (inductionVariable < last);
  var inductionVariable_0 = 0;
  var last_0 = $this.t7_1;
  if (inductionVariable_0 < last_0)
    $l$loop_0: do {
      var index_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if (!iterator.h())
        break $l$loop_0;
      $this.u7_1[index_0] = iterator.i();
    }
     while (inductionVariable_0 < last_0);
  $this.v7_1 = $this.v7_1 + elements.j() | 0;
}
function registerModification_0($this) {
  $this.c2_1 = $this.c2_1 + 1 | 0;
}
function Companion_7() {
  Companion_instance_7 = this;
  var tmp = this;
  // Inline function 'kotlin.emptyArray' call
  tmp.w7_1 = [];
  this.x7_1 = 10;
}
var Companion_instance_7;
function Companion_getInstance_7() {
  if (Companion_instance_7 == null)
    new Companion_7();
  return Companion_instance_7;
}
protoOf(ArrayDeque).j = function () {
  return this.v7_1;
};
protoOf(ArrayDeque).o = function () {
  return this.v7_1 === 0;
};
protoOf(ArrayDeque).y7 = function (element) {
  registerModification_0(this);
  ensureCapacity_0(this, this.v7_1 + 1 | 0);
  this.t7_1 = decremented(this, this.t7_1);
  this.u7_1[this.t7_1] = element;
  this.v7_1 = this.v7_1 + 1 | 0;
};
protoOf(ArrayDeque).z7 = function (element) {
  registerModification_0(this);
  ensureCapacity_0(this, this.v7_1 + 1 | 0);
  var tmp = this.u7_1;
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = this.v7_1;
  tmp[positiveMod(this, this.t7_1 + index | 0)] = element;
  this.v7_1 = this.v7_1 + 1 | 0;
};
protoOf(ArrayDeque).a8 = function () {
  if (this.o())
    throw NoSuchElementException_init_$Create$_0('ArrayDeque is empty.');
  registerModification_0(this);
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var internalIndex = this.t7_1;
  var element = this.u7_1[internalIndex];
  this.u7_1[this.t7_1] = null;
  this.t7_1 = incremented(this, this.t7_1);
  this.v7_1 = this.v7_1 - 1 | 0;
  return element;
};
protoOf(ArrayDeque).b8 = function () {
  if (this.o())
    throw NoSuchElementException_init_$Create$_0('ArrayDeque is empty.');
  registerModification_0(this);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = get_lastIndex_2(this);
  var internalLastIndex = positiveMod(this, this.t7_1 + index | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var element = this.u7_1[internalLastIndex];
  this.u7_1[internalLastIndex] = null;
  this.v7_1 = this.v7_1 - 1 | 0;
  return element;
};
protoOf(ArrayDeque).e = function (element) {
  this.z7(element);
  return true;
};
protoOf(ArrayDeque).l2 = function (index, element) {
  Companion_instance_4.i2(index, this.v7_1);
  if (index === this.v7_1) {
    this.z7(element);
    return Unit_instance;
  } else if (index === 0) {
    this.y7(element);
    return Unit_instance;
  }
  registerModification_0(this);
  ensureCapacity_0(this, this.v7_1 + 1 | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var internalIndex = positiveMod(this, this.t7_1 + index | 0);
  if (index < (this.v7_1 + 1 | 0) >> 1) {
    var decrementedInternalIndex = decremented(this, internalIndex);
    var decrementedHead = decremented(this, this.t7_1);
    if (decrementedInternalIndex >= this.t7_1) {
      this.u7_1[decrementedHead] = this.u7_1[this.t7_1];
      var tmp0 = this.u7_1;
      var tmp2 = this.u7_1;
      var tmp4 = this.t7_1;
      var tmp6 = this.t7_1 + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = decrementedInternalIndex + 1 | 0;
      arrayCopy(tmp0, tmp2, tmp4, tmp6, endIndex);
    } else {
      var tmp0_0 = this.u7_1;
      var tmp2_0 = this.u7_1;
      var tmp4_0 = this.t7_1 - 1 | 0;
      var tmp6_0 = this.t7_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_0 = this.u7_1.length;
      arrayCopy(tmp0_0, tmp2_0, tmp4_0, tmp6_0, endIndex_0);
      this.u7_1[this.u7_1.length - 1 | 0] = this.u7_1[0];
      var tmp0_1 = this.u7_1;
      var tmp2_1 = this.u7_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_1 = decrementedInternalIndex + 1 | 0;
      arrayCopy(tmp0_1, tmp2_1, 0, 1, endIndex_1);
    }
    this.u7_1[decrementedInternalIndex] = element;
    this.t7_1 = decrementedHead;
  } else {
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index_0 = this.v7_1;
    var tail = positiveMod(this, this.t7_1 + index_0 | 0);
    if (internalIndex < tail) {
      var tmp0_2 = this.u7_1;
      var tmp2_2 = this.u7_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destinationOffset = internalIndex + 1 | 0;
      arrayCopy(tmp0_2, tmp2_2, destinationOffset, internalIndex, tail);
    } else {
      var tmp0_3 = this.u7_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destination = this.u7_1;
      arrayCopy(tmp0_3, destination, 1, 0, tail);
      this.u7_1[0] = this.u7_1[this.u7_1.length - 1 | 0];
      var tmp0_4 = this.u7_1;
      var tmp2_3 = this.u7_1;
      var tmp4_1 = internalIndex + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_2 = this.u7_1.length - 1 | 0;
      arrayCopy(tmp0_4, tmp2_3, tmp4_1, internalIndex, endIndex_2);
    }
    this.u7_1[internalIndex] = element;
  }
  this.v7_1 = this.v7_1 + 1 | 0;
};
protoOf(ArrayDeque).w1 = function (elements) {
  if (elements.o())
    return false;
  registerModification_0(this);
  ensureCapacity_0(this, this.v7_1 + elements.j() | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = this.v7_1;
  var tmp$ret$0 = positiveMod(this, this.t7_1 + index | 0);
  copyCollectionElements(this, tmp$ret$0, elements);
  return true;
};
protoOf(ArrayDeque).n = function (index) {
  Companion_instance_4.c3(index, this.v7_1);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var internalIndex = positiveMod(this, this.t7_1 + index | 0);
  return this.u7_1[internalIndex];
};
protoOf(ArrayDeque).v1 = function (index, element) {
  Companion_instance_4.c3(index, this.v7_1);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var internalIndex = positiveMod(this, this.t7_1 + index | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var oldElement = this.u7_1[internalIndex];
  this.u7_1[internalIndex] = element;
  return oldElement;
};
protoOf(ArrayDeque).z = function (element) {
  return !(this.m2(element) === -1);
};
protoOf(ArrayDeque).m2 = function (element) {
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = this.v7_1;
  var tail = positiveMod(this, this.t7_1 + index | 0);
  if (this.t7_1 < tail) {
    var inductionVariable = this.t7_1;
    if (inductionVariable < tail)
      do {
        var index_0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (equals(element, this.u7_1[index_0]))
          return index_0 - this.t7_1 | 0;
      }
       while (inductionVariable < tail);
  } else {
    var tmp;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!this.o()) {
      tmp = this.t7_1 >= tail;
    } else {
      tmp = false;
    }
    if (tmp) {
      var inductionVariable_0 = this.t7_1;
      var last = this.u7_1.length;
      if (inductionVariable_0 < last)
        do {
          var index_1 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, this.u7_1[index_1]))
            return index_1 - this.t7_1 | 0;
        }
         while (inductionVariable_0 < last);
      var inductionVariable_1 = 0;
      if (inductionVariable_1 < tail)
        do {
          var index_2 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          if (equals(element, this.u7_1[index_2]))
            return (index_2 + this.u7_1.length | 0) - this.t7_1 | 0;
        }
         while (inductionVariable_1 < tail);
    }
  }
  return -1;
};
protoOf(ArrayDeque).d2 = function (index) {
  Companion_instance_4.c3(index, this.v7_1);
  if (index === get_lastIndex_2(this)) {
    return this.b8();
  } else if (index === 0) {
    return this.a8();
  }
  registerModification_0(this);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var internalIndex = positiveMod(this, this.t7_1 + index | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var element = this.u7_1[internalIndex];
  if (index < this.v7_1 >> 1) {
    if (internalIndex >= this.t7_1) {
      var tmp0 = this.u7_1;
      var tmp2 = this.u7_1;
      var tmp4 = this.t7_1 + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var startIndex = this.t7_1;
      arrayCopy(tmp0, tmp2, tmp4, startIndex, internalIndex);
    } else {
      var tmp0_0 = this.u7_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destination = this.u7_1;
      arrayCopy(tmp0_0, destination, 1, 0, internalIndex);
      this.u7_1[0] = this.u7_1[this.u7_1.length - 1 | 0];
      var tmp0_1 = this.u7_1;
      var tmp2_0 = this.u7_1;
      var tmp4_0 = this.t7_1 + 1 | 0;
      var tmp6 = this.t7_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = this.u7_1.length - 1 | 0;
      arrayCopy(tmp0_1, tmp2_0, tmp4_0, tmp6, endIndex);
    }
    this.u7_1[this.t7_1] = null;
    this.t7_1 = incremented(this, this.t7_1);
  } else {
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index_0 = get_lastIndex_2(this);
    var internalLastIndex = positiveMod(this, this.t7_1 + index_0 | 0);
    if (internalIndex <= internalLastIndex) {
      var tmp0_2 = this.u7_1;
      var tmp2_1 = this.u7_1;
      var tmp6_0 = internalIndex + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_0 = internalLastIndex + 1 | 0;
      arrayCopy(tmp0_2, tmp2_1, internalIndex, tmp6_0, endIndex_0);
    } else {
      var tmp0_3 = this.u7_1;
      var tmp2_2 = this.u7_1;
      var tmp6_1 = internalIndex + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_1 = this.u7_1.length;
      arrayCopy(tmp0_3, tmp2_2, internalIndex, tmp6_1, endIndex_1);
      this.u7_1[this.u7_1.length - 1 | 0] = this.u7_1[0];
      var tmp0_4 = this.u7_1;
      var tmp2_3 = this.u7_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_2 = internalLastIndex + 1 | 0;
      arrayCopy(tmp0_4, tmp2_3, 0, 1, endIndex_2);
    }
    this.u7_1[internalLastIndex] = null;
  }
  this.v7_1 = this.v7_1 - 1 | 0;
  return element;
};
protoOf(ArrayDeque).c8 = function (array) {
  var tmp = array.length >= this.v7_1 ? array : arrayOfNulls(array, this.v7_1);
  var dest = isArray(tmp) ? tmp : THROW_CCE();
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = this.v7_1;
  var tail = positiveMod(this, this.t7_1 + index | 0);
  if (this.t7_1 < tail) {
    var tmp0 = this.u7_1;
    // Inline function 'kotlin.collections.copyInto' call
    var startIndex = this.t7_1;
    arrayCopy(tmp0, dest, 0, startIndex, tail);
  } else {
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!this.o()) {
      var tmp0_0 = this.u7_1;
      var tmp6 = this.t7_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = this.u7_1.length;
      arrayCopy(tmp0_0, dest, 0, tmp6, endIndex);
      var tmp0_1 = this.u7_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destinationOffset = this.u7_1.length - this.t7_1 | 0;
      arrayCopy(tmp0_1, dest, destinationOffset, 0, tail);
    }
  }
  var tmp_0 = terminateCollectionToArray(this.v7_1, dest);
  return isArray(tmp_0) ? tmp_0 : THROW_CCE();
};
protoOf(ArrayDeque).f3 = function () {
  // Inline function 'kotlin.arrayOfNulls' call
  var size = this.v7_1;
  var tmp$ret$0 = Array(size);
  return this.c8(tmp$ret$0);
};
protoOf(ArrayDeque).toArray = function () {
  return this.f3();
};
function ArrayDeque() {
  Companion_getInstance_7();
  this.t7_1 = 0;
  this.v7_1 = 0;
}
function collectionToArrayCommonImpl(collection) {
  if (collection.o()) {
    // Inline function 'kotlin.emptyArray' call
    return [];
  }
  // Inline function 'kotlin.arrayOfNulls' call
  var size = collection.j();
  var destination = Array(size);
  var iterator = collection.g();
  var index = 0;
  while (iterator.h()) {
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    destination[_unary__edvuaz] = iterator.i();
  }
  return destination;
}
function listOf_0(elements) {
  return elements.length > 0 ? asList(elements) : emptyList();
}
function get_indices_2(_this__u8e3s4) {
  return numberRangeToNumber(0, _this__u8e3s4.j() - 1 | 0);
}
function emptyList() {
  return EmptyList_getInstance();
}
function arrayListOf(elements) {
  var tmp;
  if (elements.length === 0) {
    tmp = ArrayList_init_$Create$();
  } else {
    // Inline function 'kotlin.collections.asArrayList' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = new ArrayList(elements);
  }
  return tmp;
}
function listOfNotNull(elements) {
  return filterNotNull(elements);
}
function optimizeReadOnlyList(_this__u8e3s4) {
  switch (_this__u8e3s4.j()) {
    case 0:
      return emptyList();
    case 1:
      return listOf(_this__u8e3s4.n(0));
    default:
      return _this__u8e3s4;
  }
}
function get_lastIndex_2(_this__u8e3s4) {
  return _this__u8e3s4.j() - 1 | 0;
}
function EmptyList() {
  EmptyList_instance = this;
  this.d8_1 = new Long(-1478467534, -1720727600);
}
protoOf(EmptyList).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtList) : false) {
    tmp = other.o();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptyList).hashCode = function () {
  return 1;
};
protoOf(EmptyList).toString = function () {
  return '[]';
};
protoOf(EmptyList).j = function () {
  return 0;
};
protoOf(EmptyList).o = function () {
  return true;
};
protoOf(EmptyList).e8 = function (element) {
  return false;
};
protoOf(EmptyList).z = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.e8(tmp);
};
protoOf(EmptyList).n = function (index) {
  throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
};
protoOf(EmptyList).g = function () {
  return EmptyIterator_instance;
};
protoOf(EmptyList).a1 = function (index) {
  if (!(index === 0))
    throw IndexOutOfBoundsException_init_$Create$_0('Index: ' + index);
  return EmptyIterator_instance;
};
var EmptyList_instance;
function EmptyList_getInstance() {
  if (EmptyList_instance == null)
    new EmptyList();
  return EmptyList_instance;
}
function EmptyIterator() {
}
protoOf(EmptyIterator).h = function () {
  return false;
};
protoOf(EmptyIterator).j2 = function () {
  return false;
};
protoOf(EmptyIterator).i = function () {
  throw NoSuchElementException_init_$Create$();
};
protoOf(EmptyIterator).k2 = function () {
  throw NoSuchElementException_init_$Create$();
};
var EmptyIterator_instance;
function EmptyIterator_getInstance() {
  return EmptyIterator_instance;
}
function throwIndexOverflow() {
  throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
}
function collectionSizeOrDefault(_this__u8e3s4, default_0) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = _this__u8e3s4.j();
  } else {
    tmp = default_0;
  }
  return tmp;
}
function mapOf(pairs) {
  return pairs.length > 0 ? toMap(pairs, LinkedHashMap_init_$Create$_0(mapCapacity(pairs.length))) : emptyMap();
}
function toMap(_this__u8e3s4, destination) {
  // Inline function 'kotlin.apply' call
  putAll(destination, _this__u8e3s4);
  return destination;
}
function emptyMap() {
  var tmp = EmptyMap_getInstance();
  return isInterface(tmp, KtMap) ? tmp : THROW_CCE();
}
function putAll(_this__u8e3s4, pairs) {
  var inductionVariable = 0;
  var last = pairs.length;
  while (inductionVariable < last) {
    var _destruct__k2r9zo = pairs[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var key = _destruct__k2r9zo.h8();
    var value = _destruct__k2r9zo.i8();
    _this__u8e3s4.v2(key, value);
  }
}
function EmptyMap() {
  EmptyMap_instance = this;
  this.j8_1 = new Long(-888910638, 1920087921);
}
protoOf(EmptyMap).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtMap) : false) {
    tmp = other.o();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptyMap).hashCode = function () {
  return 0;
};
protoOf(EmptyMap).toString = function () {
  return '{}';
};
protoOf(EmptyMap).j = function () {
  return 0;
};
protoOf(EmptyMap).o = function () {
  return true;
};
protoOf(EmptyMap).k8 = function (key) {
  return false;
};
protoOf(EmptyMap).e1 = function (key) {
  if (!true)
    return false;
  return this.k8(key);
};
protoOf(EmptyMap).l8 = function (key) {
  return null;
};
protoOf(EmptyMap).f1 = function (key) {
  if (!true)
    return null;
  return this.l8(key);
};
protoOf(EmptyMap).g1 = function () {
  return EmptySet_getInstance();
};
var EmptyMap_instance;
function EmptyMap_getInstance() {
  if (EmptyMap_instance == null)
    new EmptyMap();
  return EmptyMap_instance;
}
function removeAll(_this__u8e3s4, predicate) {
  return filterInPlace(_this__u8e3s4, predicate, true);
}
function removeAll_0(_this__u8e3s4, predicate) {
  return filterInPlace_0(_this__u8e3s4, predicate, true);
}
function addAll(_this__u8e3s4, elements) {
  if (isInterface(elements, Collection))
    return _this__u8e3s4.w1(elements);
  else {
    var result = false;
    var _iterator__ex2g4s = elements.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      if (_this__u8e3s4.e(item))
        result = true;
    }
    return result;
  }
}
function filterInPlace(_this__u8e3s4, predicate, predicateResultToRemove) {
  if (!isInterface(_this__u8e3s4, RandomAccess)) {
    return filterInPlace_0(isInterface(_this__u8e3s4, MutableIterable) ? _this__u8e3s4 : THROW_CCE(), predicate, predicateResultToRemove);
  }
  var writeIndex = 0;
  var inductionVariable = 0;
  var last = get_lastIndex_2(_this__u8e3s4);
  if (inductionVariable <= last)
    $l$loop: do {
      var readIndex = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var element = _this__u8e3s4.n(readIndex);
      if (predicate(element) === predicateResultToRemove)
        continue $l$loop;
      if (!(writeIndex === readIndex)) {
        _this__u8e3s4.v1(writeIndex, element);
      }
      writeIndex = writeIndex + 1 | 0;
    }
     while (!(readIndex === last));
  if (writeIndex < _this__u8e3s4.j()) {
    var inductionVariable_0 = get_lastIndex_2(_this__u8e3s4);
    var last_0 = writeIndex;
    if (last_0 <= inductionVariable_0)
      do {
        var removeIndex = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + -1 | 0;
        _this__u8e3s4.d2(removeIndex);
      }
       while (!(removeIndex === last_0));
    return true;
  } else {
    return false;
  }
}
function filterInPlace_0(_this__u8e3s4, predicate, predicateResultToRemove) {
  var result = false;
  // Inline function 'kotlin.with' call
  var $this$with = _this__u8e3s4.g();
  while ($this$with.h())
    if (predicate($this$with.i()) === predicateResultToRemove) {
      $this$with.b2();
      result = true;
    }
  return result;
}
function IntIterator() {
}
protoOf(IntIterator).i = function () {
  return this.m8();
};
function TransformingSequence$iterator$1(this$0) {
  this.o8_1 = this$0;
  this.n8_1 = this$0.p8_1.g();
}
protoOf(TransformingSequence$iterator$1).i = function () {
  return this.o8_1.q8_1(this.n8_1.i());
};
protoOf(TransformingSequence$iterator$1).h = function () {
  return this.n8_1.h();
};
function TransformingSequence(sequence, transformer) {
  this.p8_1 = sequence;
  this.q8_1 = transformer;
}
protoOf(TransformingSequence).g = function () {
  return new TransformingSequence$iterator$1(this);
};
function setOf_0(elements) {
  return toSet(elements);
}
function EmptySet() {
  EmptySet_instance = this;
  this.r8_1 = new Long(1993859828, 793161749);
}
protoOf(EmptySet).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtSet) : false) {
    tmp = other.o();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptySet).hashCode = function () {
  return 0;
};
protoOf(EmptySet).toString = function () {
  return '[]';
};
protoOf(EmptySet).j = function () {
  return 0;
};
protoOf(EmptySet).o = function () {
  return true;
};
protoOf(EmptySet).e8 = function (element) {
  return false;
};
protoOf(EmptySet).z = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.e8(tmp);
};
protoOf(EmptySet).s8 = function (elements) {
  return elements.o();
};
protoOf(EmptySet).b1 = function (elements) {
  return this.s8(elements);
};
protoOf(EmptySet).g = function () {
  return EmptyIterator_instance;
};
var EmptySet_instance;
function EmptySet_getInstance() {
  if (EmptySet_instance == null)
    new EmptySet();
  return EmptySet_instance;
}
function emptySet() {
  return EmptySet_getInstance();
}
function optimizeReadOnlySet(_this__u8e3s4) {
  switch (_this__u8e3s4.j()) {
    case 0:
      return emptySet();
    case 1:
      return setOf(_this__u8e3s4.g().i());
    default:
      return _this__u8e3s4;
  }
}
function hashSetOf(elements) {
  return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
}
function compareValues(a, b) {
  if (a == null)
    return b == null ? 0 : -1;
  if (b == null)
    return 1;
  return compareTo((!(a == null) ? isComparable(a) : false) ? a : THROW_CCE(), b);
}
function getProgressionLastElement(start, end, step) {
  var tmp;
  if (step > 0) {
    tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
  } else if (step < 0) {
    tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
  } else {
    throw IllegalArgumentException_init_$Create$_0('Step is zero.');
  }
  return tmp;
}
function differenceModulo(a, b, c) {
  return mod(mod(a, c) - mod(b, c) | 0, c);
}
function mod(a, b) {
  var mod = a % b | 0;
  return mod >= 0 ? mod : mod + b | 0;
}
function Default() {
  Default_instance = this;
  Random.call(this);
  this.t8_1 = defaultPlatformRandom();
}
protoOf(Default).u8 = function (bitCount) {
  return this.t8_1.u8(bitCount);
};
protoOf(Default).m8 = function () {
  return this.t8_1.m8();
};
protoOf(Default).v8 = function () {
  return this.t8_1.v8();
};
var Default_instance;
function Default_getInstance() {
  if (Default_instance == null)
    new Default();
  return Default_instance;
}
function Random() {
  Default_getInstance();
}
protoOf(Random).m8 = function () {
  return this.u8(32);
};
protoOf(Random).v8 = function () {
  var tmp0 = shiftLeft(fromInt(this.m8()), 32);
  // Inline function 'kotlin.Long.plus' call
  var other = this.m8();
  return add(tmp0, fromInt(other));
};
function Random_0(seed) {
  return XorWowRandom_init_$Create$(seed, seed >> 31);
}
function takeUpperBits(_this__u8e3s4, bitCount) {
  return (_this__u8e3s4 >>> (32 - bitCount | 0) | 0) & (-bitCount | 0) >> 31;
}
function XorWowRandom_init_$Init$(seed1, seed2, $this) {
  XorWowRandom.call($this, seed1, seed2, 0, 0, ~seed1, seed1 << 10 ^ (seed2 >>> 4 | 0));
  return $this;
}
function XorWowRandom_init_$Create$(seed1, seed2) {
  return XorWowRandom_init_$Init$(seed1, seed2, objectCreate(protoOf(XorWowRandom)));
}
function checkInvariants($this) {
  // Inline function 'kotlin.require' call
  if (!!(($this.w8_1 | $this.x8_1 | $this.y8_1 | $this.z8_1 | $this.a9_1) === 0)) {
    var message = 'Initial state must have at least one non-zero element.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
function Companion_8() {
  Companion_instance_8 = this;
  this.c9_1 = new Long(0, 0);
}
var Companion_instance_8;
function Companion_getInstance_8() {
  if (Companion_instance_8 == null)
    new Companion_8();
  return Companion_instance_8;
}
function XorWowRandom(x, y, z, w, v, addend) {
  Companion_getInstance_8();
  Random.call(this);
  this.w8_1 = x;
  this.x8_1 = y;
  this.y8_1 = z;
  this.z8_1 = w;
  this.a9_1 = v;
  this.b9_1 = addend;
  checkInvariants(this);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 64)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      this.m8();
    }
     while (inductionVariable < 64);
}
protoOf(XorWowRandom).m8 = function () {
  var t = this.w8_1;
  t = t ^ (t >>> 2 | 0);
  this.w8_1 = this.x8_1;
  this.x8_1 = this.y8_1;
  this.y8_1 = this.z8_1;
  var v0 = this.a9_1;
  this.z8_1 = v0;
  t = t ^ t << 1 ^ v0 ^ v0 << 4;
  this.a9_1 = t;
  this.b9_1 = this.b9_1 + 362437 | 0;
  return t + this.b9_1 | 0;
};
protoOf(XorWowRandom).u8 = function (bitCount) {
  return takeUpperBits(this.m8(), bitCount);
};
function Companion_9() {
  Companion_instance_9 = this;
  this.q_1 = new IntRange(1, 0);
}
var Companion_instance_9;
function Companion_getInstance_9() {
  if (Companion_instance_9 == null)
    new Companion_9();
  return Companion_instance_9;
}
function IntRange(start, endInclusive) {
  Companion_getInstance_9();
  IntProgression.call(this, start, endInclusive, 1);
}
protoOf(IntRange).s = function () {
  return this.t_1;
};
protoOf(IntRange).r = function () {
  return this.u_1;
};
protoOf(IntRange).o = function () {
  return this.t_1 > this.u_1;
};
protoOf(IntRange).equals = function (other) {
  var tmp;
  if (other instanceof IntRange) {
    tmp = this.o() && other.o() || (this.t_1 === other.t_1 && this.u_1 === other.u_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntRange).hashCode = function () {
  return this.o() ? -1 : imul_0(31, this.t_1) + this.u_1 | 0;
};
protoOf(IntRange).toString = function () {
  return '' + this.t_1 + '..' + this.u_1;
};
function IntProgressionIterator(first, last, step) {
  IntIterator.call(this);
  this.d9_1 = step;
  this.e9_1 = last;
  this.f9_1 = this.d9_1 > 0 ? first <= last : first >= last;
  this.g9_1 = this.f9_1 ? first : this.e9_1;
}
protoOf(IntProgressionIterator).h = function () {
  return this.f9_1;
};
protoOf(IntProgressionIterator).m8 = function () {
  var value = this.g9_1;
  if (value === this.e9_1) {
    if (!this.f9_1)
      throw NoSuchElementException_init_$Create$();
    this.f9_1 = false;
  } else {
    this.g9_1 = this.g9_1 + this.d9_1 | 0;
  }
  return value;
};
function Companion_10() {
}
protoOf(Companion_10).w = function (rangeStart, rangeEnd, step) {
  return new IntProgression(rangeStart, rangeEnd, step);
};
var Companion_instance_10;
function Companion_getInstance_10() {
  return Companion_instance_10;
}
function IntProgression(start, endInclusive, step) {
  if (step === 0)
    throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
  if (step === -2147483648)
    throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
  this.t_1 = start;
  this.u_1 = getProgressionLastElement(start, endInclusive, step);
  this.v_1 = step;
}
protoOf(IntProgression).g = function () {
  return new IntProgressionIterator(this.t_1, this.u_1, this.v_1);
};
protoOf(IntProgression).o = function () {
  return this.v_1 > 0 ? this.t_1 > this.u_1 : this.t_1 < this.u_1;
};
protoOf(IntProgression).equals = function (other) {
  var tmp;
  if (other instanceof IntProgression) {
    tmp = this.o() && other.o() || (this.t_1 === other.t_1 && this.u_1 === other.u_1 && this.v_1 === other.v_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntProgression).hashCode = function () {
  return this.o() ? -1 : imul_0(31, imul_0(31, this.t_1) + this.u_1 | 0) + this.v_1 | 0;
};
protoOf(IntProgression).toString = function () {
  return this.v_1 > 0 ? '' + this.t_1 + '..' + this.u_1 + ' step ' + this.v_1 : '' + this.t_1 + ' downTo ' + this.u_1 + ' step ' + (-this.v_1 | 0);
};
function ClosedRange() {
}
function ClosedFloatingPointRange() {
}
function checkStepIsPositive(isPositive, step) {
  if (!isPositive)
    throw IllegalArgumentException_init_$Create$_0('Step must be positive, was: ' + toString_1(step) + '.');
}
function appendElement(_this__u8e3s4, element, transform) {
  if (!(transform == null))
    _this__u8e3s4.f(transform(element));
  else {
    if (element == null ? true : isCharSequence(element))
      _this__u8e3s4.f(element);
    else {
      if (element instanceof Char)
        _this__u8e3s4.n5(element.h9_1);
      else {
        _this__u8e3s4.f(toString_1(element));
      }
    }
  }
}
function digitToInt(_this__u8e3s4, radix) {
  var tmp0_elvis_lhs = digitToIntOrNull(_this__u8e3s4, radix);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    throw IllegalArgumentException_init_$Create$_0('Char ' + toString(_this__u8e3s4) + ' is not a digit in the given radix=' + radix);
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function equals_0(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (_this__u8e3s4 === other)
    return true;
  if (!ignoreCase)
    return false;
  var thisUpper = uppercaseChar(_this__u8e3s4);
  var otherUpper = uppercaseChar(other);
  var tmp;
  if (thisUpper === otherUpper) {
    tmp = true;
  } else {
    // Inline function 'kotlin.text.lowercaseChar' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$1 = toString(thisUpper).toLowerCase();
    var tmp_0 = charCodeAt(tmp$ret$1, 0);
    // Inline function 'kotlin.text.lowercaseChar' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$5 = toString(otherUpper).toLowerCase();
    tmp = tmp_0 === charCodeAt(tmp$ret$5, 0);
  }
  return tmp;
}
function digitToIntOrNull(_this__u8e3s4, radix) {
  checkRadix(radix);
  // Inline function 'kotlin.takeIf' call
  var this_0 = digitOf(_this__u8e3s4, radix);
  var tmp;
  if (this_0 >= 0) {
    tmp = this_0;
  } else {
    tmp = null;
  }
  return tmp;
}
function toIntOrNull(_this__u8e3s4) {
  return toIntOrNull_0(_this__u8e3s4, 10);
}
function numberFormatError(input) {
  throw NumberFormatException_init_$Create$_0("Invalid number format: '" + input + "'");
}
function toIntOrNull_0(_this__u8e3s4, radix) {
  checkRadix(radix);
  var length = _this__u8e3s4.length;
  if (length === 0)
    return null;
  var start;
  var isNegative;
  var limit;
  var firstChar = charCodeAt(_this__u8e3s4, 0);
  if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
    if (length === 1)
      return null;
    start = 1;
    if (firstChar === _Char___init__impl__6a9atx(45)) {
      isNegative = true;
      limit = -2147483648;
    } else if (firstChar === _Char___init__impl__6a9atx(43)) {
      isNegative = false;
      limit = -2147483647;
    } else
      return null;
  } else {
    start = 0;
    isNegative = false;
    limit = -2147483647;
  }
  var limitForMaxRadix = -59652323;
  var limitBeforeMul = limitForMaxRadix;
  var result = 0;
  var inductionVariable = start;
  if (inductionVariable < length)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
      if (digit < 0)
        return null;
      if (result < limitBeforeMul) {
        if (limitBeforeMul === limitForMaxRadix) {
          limitBeforeMul = limit / radix | 0;
          if (result < limitBeforeMul) {
            return null;
          }
        } else {
          return null;
        }
      }
      result = imul_0(result, radix);
      if (result < (limit + digit | 0))
        return null;
      result = result - digit | 0;
    }
     while (inductionVariable < length);
  return isNegative ? result : -result | 0;
}
function contains(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  if (typeof other === 'string') {
    tmp = indexOf_0(_this__u8e3s4, other, VOID, ignoreCase) >= 0;
  } else {
    tmp = indexOf_1(_this__u8e3s4, other, 0, charSequenceLength(_this__u8e3s4), ignoreCase) >= 0;
  }
  return tmp;
}
function split(_this__u8e3s4, delimiters, ignoreCase, limit) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  limit = limit === VOID ? 0 : limit;
  if (delimiters.length === 1) {
    var delimiter = delimiters[0];
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(delimiter) > 0) {
      return split_0(_this__u8e3s4, delimiter, ignoreCase, limit);
    }
  }
  // Inline function 'kotlin.collections.map' call
  var this_0 = asIterable(rangesDelimitedBy(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$3 = substring_1(_this__u8e3s4, item);
    destination.e(tmp$ret$3);
  }
  return destination;
}
function substringBefore(_this__u8e3s4, delimiter, missingDelimiterValue) {
  missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
  var index = indexOf_0(_this__u8e3s4, delimiter);
  return index === -1 ? missingDelimiterValue : substring(_this__u8e3s4, 0, index);
}
function lines(_this__u8e3s4) {
  return toList_0(lineSequence(_this__u8e3s4));
}
function padStart(_this__u8e3s4, length, padChar) {
  padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
  return toString_1(padStart_0(isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE(), length, padChar));
}
function substringAfter(_this__u8e3s4, delimiter, missingDelimiterValue) {
  missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
  var index = indexOf_2(_this__u8e3s4, delimiter);
  return index === -1 ? missingDelimiterValue : substring(_this__u8e3s4, index + 1 | 0, _this__u8e3s4.length);
}
function indexOf_0(_this__u8e3s4, string, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    tmp = indexOf_1(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
  } else {
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.indexOf(string, startIndex);
  }
  return tmp;
}
function indexOf_1(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
  last = last === VOID ? false : last;
  var indices = !last ? numberRangeToNumber(coerceAtLeast_0(startIndex, 0), coerceAtMost_0(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost_0(startIndex, get_lastIndex_3(_this__u8e3s4)), coerceAtLeast_0(endIndex, 0));
  var tmp;
  if (typeof _this__u8e3s4 === 'string') {
    tmp = typeof other === 'string';
  } else {
    tmp = false;
  }
  if (tmp) {
    var inductionVariable = indices.t_1;
    var last_0 = indices.u_1;
    var step = indices.v_1;
    if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + step | 0;
        if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase))
          return index;
      }
       while (!(index === last_0));
  } else {
    var inductionVariable_0 = indices.t_1;
    var last_1 = indices.u_1;
    var step_0 = indices.v_1;
    if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + step_0 | 0;
        if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase))
          return index_0;
      }
       while (!(index_0 === last_1));
  }
  return -1;
}
function split_0(_this__u8e3s4, delimiter, ignoreCase, limit) {
  requireNonNegativeLimit(limit);
  var currentOffset = 0;
  var nextIndex = indexOf_0(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
  if (nextIndex === -1 || limit === 1) {
    return listOf(toString_1(_this__u8e3s4));
  }
  var isLimited = limit > 0;
  var result = ArrayList_init_$Create$_0(isLimited ? coerceAtMost_0(limit, 10) : 10);
  $l$loop: do {
    var tmp2 = currentOffset;
    // Inline function 'kotlin.text.substring' call
    var endIndex = nextIndex;
    var tmp$ret$0 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex));
    result.e(tmp$ret$0);
    currentOffset = nextIndex + delimiter.length | 0;
    if (isLimited && result.j() === (limit - 1 | 0))
      break $l$loop;
    nextIndex = indexOf_0(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
  }
   while (!(nextIndex === -1));
  var tmp2_0 = currentOffset;
  // Inline function 'kotlin.text.substring' call
  var endIndex_0 = charSequenceLength(_this__u8e3s4);
  var tmp$ret$1 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2_0, endIndex_0));
  result.e(tmp$ret$1);
  return result;
}
function rangesDelimitedBy(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  limit = limit === VOID ? 0 : limit;
  requireNonNegativeLimit(limit);
  var delimitersList = asList(delimiters);
  return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda(delimitersList, ignoreCase));
}
function substring_1(_this__u8e3s4, range) {
  return toString_1(charSequenceSubSequence(_this__u8e3s4, range.s(), range.r() + 1 | 0));
}
function isBlank(_this__u8e3s4) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.text.all' call
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(_this__u8e3s4)) {
      var element = charSequenceGet(_this__u8e3s4, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      if (!isWhitespace(element)) {
        tmp$ret$0 = false;
        break $l$block;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
}
function lineSequence(_this__u8e3s4) {
  // Inline function 'kotlin.sequences.Sequence' call
  return new lineSequence$$inlined$Sequence$1(_this__u8e3s4);
}
function padStart_0(_this__u8e3s4, length, padChar) {
  padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
  if (length < 0)
    throw IllegalArgumentException_init_$Create$_0('Desired length ' + length + ' is less than zero.');
  if (length <= charSequenceLength(_this__u8e3s4))
    return charSequenceSubSequence(_this__u8e3s4, 0, charSequenceLength(_this__u8e3s4));
  var sb = StringBuilder_init_$Create$(length);
  var inductionVariable = 1;
  var last = length - charSequenceLength(_this__u8e3s4) | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      sb.n5(padChar);
    }
     while (!(i === last));
  sb.f(_this__u8e3s4);
  return sb;
}
function indexOf_2(_this__u8e3s4, char, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    // Inline function 'kotlin.charArrayOf' call
    var tmp$ret$0 = charArrayOf([char]);
    tmp = indexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
  } else {
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.text.nativeIndexOf' call
    var str = toString(char);
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.indexOf(str, startIndex);
  }
  return tmp;
}
function get_lastIndex_3(_this__u8e3s4) {
  return charSequenceLength(_this__u8e3s4) - 1 | 0;
}
function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
  if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
    return false;
  }
  var inductionVariable = 0;
  if (inductionVariable < length)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
        return false;
    }
     while (inductionVariable < length);
  return true;
}
function requireNonNegativeLimit(limit) {
  // Inline function 'kotlin.require' call
  if (!(limit >= 0)) {
    var message = 'Limit must be non-negative, but was ' + limit;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return Unit_instance;
}
function calcNext($this) {
  if ($this.k9_1 < 0) {
    $this.i9_1 = 0;
    $this.l9_1 = null;
  } else {
    var tmp;
    var tmp_0;
    if ($this.n9_1.q9_1 > 0) {
      $this.m9_1 = $this.m9_1 + 1 | 0;
      tmp_0 = $this.m9_1 >= $this.n9_1.q9_1;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = $this.k9_1 > charSequenceLength($this.n9_1.o9_1);
    }
    if (tmp) {
      $this.l9_1 = numberRangeToNumber($this.j9_1, get_lastIndex_3($this.n9_1.o9_1));
      $this.k9_1 = -1;
    } else {
      var match = $this.n9_1.r9_1($this.n9_1.o9_1, $this.k9_1);
      if (match == null) {
        $this.l9_1 = numberRangeToNumber($this.j9_1, get_lastIndex_3($this.n9_1.o9_1));
        $this.k9_1 = -1;
      } else {
        var index = match.h8();
        var length = match.i8();
        $this.l9_1 = until($this.j9_1, index);
        $this.j9_1 = index + length | 0;
        $this.k9_1 = $this.j9_1 + (length === 0 ? 1 : 0) | 0;
      }
    }
    $this.i9_1 = 1;
  }
}
function DelimitedRangesSequence$iterator$1(this$0) {
  this.n9_1 = this$0;
  this.i9_1 = -1;
  this.j9_1 = coerceIn_1(this$0.p9_1, 0, charSequenceLength(this$0.o9_1));
  this.k9_1 = this.j9_1;
  this.l9_1 = null;
  this.m9_1 = 0;
}
protoOf(DelimitedRangesSequence$iterator$1).i = function () {
  if (this.i9_1 === -1) {
    calcNext(this);
  }
  if (this.i9_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var tmp = this.l9_1;
  var result = tmp instanceof IntRange ? tmp : THROW_CCE();
  this.l9_1 = null;
  this.i9_1 = -1;
  return result;
};
protoOf(DelimitedRangesSequence$iterator$1).h = function () {
  if (this.i9_1 === -1) {
    calcNext(this);
  }
  return this.i9_1 === 1;
};
function DelimitedRangesSequence(input, startIndex, limit, getNextMatch) {
  this.o9_1 = input;
  this.p9_1 = startIndex;
  this.q9_1 = limit;
  this.r9_1 = getNextMatch;
}
protoOf(DelimitedRangesSequence).g = function () {
  return new DelimitedRangesSequence$iterator$1(this);
};
function findAnyOf(_this__u8e3s4, strings, startIndex, ignoreCase, last) {
  if (!ignoreCase && strings.j() === 1) {
    var string = single_0(strings);
    var index = !last ? indexOf_0(_this__u8e3s4, string, startIndex) : lastIndexOf(_this__u8e3s4, string, startIndex);
    return index < 0 ? null : to(index, string);
  }
  var indices = !last ? numberRangeToNumber(coerceAtLeast_0(startIndex, 0), charSequenceLength(_this__u8e3s4)) : downTo(coerceAtMost_0(startIndex, get_lastIndex_3(_this__u8e3s4)), 0);
  if (typeof _this__u8e3s4 === 'string') {
    var inductionVariable = indices.t_1;
    var last_0 = indices.u_1;
    var step = indices.v_1;
    if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
      do {
        var index_0 = inductionVariable;
        inductionVariable = inductionVariable + step | 0;
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s = strings.g();
          while (_iterator__ex2g4s.h()) {
            var element = _iterator__ex2g4s.i();
            if (regionMatches(element, 0, _this__u8e3s4, index_0, element.length, ignoreCase)) {
              tmp$ret$0 = element;
              break $l$block;
            }
          }
          tmp$ret$0 = null;
        }
        var matchingString = tmp$ret$0;
        if (!(matchingString == null))
          return to(index_0, matchingString);
      }
       while (!(index_0 === last_0));
  } else {
    var inductionVariable_0 = indices.t_1;
    var last_1 = indices.u_1;
    var step_0 = indices.v_1;
    if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
      do {
        var index_1 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + step_0 | 0;
        var tmp$ret$2;
        $l$block_0: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s_0 = strings.g();
          while (_iterator__ex2g4s_0.h()) {
            var element_0 = _iterator__ex2g4s_0.i();
            if (regionMatchesImpl(element_0, 0, _this__u8e3s4, index_1, element_0.length, ignoreCase)) {
              tmp$ret$2 = element_0;
              break $l$block_0;
            }
          }
          tmp$ret$2 = null;
        }
        var matchingString_0 = tmp$ret$2;
        if (!(matchingString_0 == null))
          return to(index_1, matchingString_0);
      }
       while (!(index_1 === last_1));
  }
  return null;
}
function State() {
  this.s9_1 = 0;
  this.t9_1 = 1;
  this.u9_1 = 2;
}
var State_instance;
function State_getInstance() {
  return State_instance;
}
function LinesIterator(string) {
  this.v9_1 = string;
  this.w9_1 = 0;
  this.x9_1 = 0;
  this.y9_1 = 0;
  this.z9_1 = 0;
}
protoOf(LinesIterator).h = function () {
  if (!(this.w9_1 === 0)) {
    return this.w9_1 === 1;
  }
  if (this.z9_1 < 0) {
    this.w9_1 = 2;
    return false;
  }
  var _delimiterLength = -1;
  var _delimiterStartIndex = charSequenceLength(this.v9_1);
  var inductionVariable = this.x9_1;
  var last = charSequenceLength(this.v9_1);
  if (inductionVariable < last)
    $l$loop: do {
      var idx = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var c = charSequenceGet(this.v9_1, idx);
      if (c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13)) {
        _delimiterLength = c === _Char___init__impl__6a9atx(13) && (idx + 1 | 0) < charSequenceLength(this.v9_1) && charSequenceGet(this.v9_1, idx + 1 | 0) === _Char___init__impl__6a9atx(10) ? 2 : 1;
        _delimiterStartIndex = idx;
        break $l$loop;
      }
    }
     while (inductionVariable < last);
  this.w9_1 = 1;
  this.z9_1 = _delimiterLength;
  this.y9_1 = _delimiterStartIndex;
  return true;
};
protoOf(LinesIterator).i = function () {
  if (!this.h()) {
    throw NoSuchElementException_init_$Create$();
  }
  this.w9_1 = 0;
  var lastIndex = this.y9_1;
  var firstIndex = this.x9_1;
  this.x9_1 = this.y9_1 + this.z9_1 | 0;
  // Inline function 'kotlin.text.substring' call
  var this_0 = this.v9_1;
  return toString_1(charSequenceSubSequence(this_0, firstIndex, lastIndex));
};
function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  if (!ignoreCase && chars.length === 1) {
    tmp = typeof _this__u8e3s4 === 'string';
  } else {
    tmp = false;
  }
  if (tmp) {
    var char = single(chars);
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.text.nativeIndexOf' call
    var str = toString(char);
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.indexOf(str, startIndex);
  }
  var inductionVariable = coerceAtLeast_0(startIndex, 0);
  var last = get_lastIndex_3(_this__u8e3s4);
  if (inductionVariable <= last)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var charAtIndex = charSequenceGet(_this__u8e3s4, index);
      var tmp$ret$3;
      $l$block: {
        // Inline function 'kotlin.collections.any' call
        var inductionVariable_0 = 0;
        var last_0 = chars.length;
        while (inductionVariable_0 < last_0) {
          var element = chars[inductionVariable_0];
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals_0(element, charAtIndex, ignoreCase)) {
            tmp$ret$3 = true;
            break $l$block;
          }
        }
        tmp$ret$3 = false;
      }
      if (tmp$ret$3)
        return index;
    }
     while (!(index === last));
  return -1;
}
function lastIndexOf(_this__u8e3s4, string, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? get_lastIndex_3(_this__u8e3s4) : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    tmp = indexOf_1(_this__u8e3s4, string, startIndex, 0, ignoreCase, true);
  } else {
    // Inline function 'kotlin.text.nativeLastIndexOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.lastIndexOf(string, startIndex);
  }
  return tmp;
}
function rangesDelimitedBy$lambda($delimitersList, $ignoreCase) {
  return function ($this$DelimitedRangesSequence, currentIndex) {
    var tmp0_safe_receiver = findAnyOf($this$DelimitedRangesSequence, $delimitersList, currentIndex, $ignoreCase, false);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = to(tmp0_safe_receiver.f8_1, tmp0_safe_receiver.g8_1.length);
    }
    return tmp;
  };
}
function lineSequence$$inlined$Sequence$1($this_lineSequence) {
  this.aa_1 = $this_lineSequence;
}
protoOf(lineSequence$$inlined$Sequence$1).g = function () {
  return new LinesIterator(this.aa_1);
};
function Destructured(match) {
  this.ba_1 = match;
}
function MatchResult() {
}
function UnsafeLazyImpl(initializer) {
  this.ca_1 = initializer;
  this.da_1 = UNINITIALIZED_VALUE_instance;
}
protoOf(UnsafeLazyImpl).d1 = function () {
  if (this.da_1 === UNINITIALIZED_VALUE_instance) {
    this.da_1 = ensureNotNull(this.ca_1)();
    this.ca_1 = null;
  }
  return this.da_1;
};
protoOf(UnsafeLazyImpl).ea = function () {
  return !(this.da_1 === UNINITIALIZED_VALUE_instance);
};
protoOf(UnsafeLazyImpl).toString = function () {
  return this.ea() ? toString_0(this.d1()) : 'Lazy value not initialized yet.';
};
function UNINITIALIZED_VALUE() {
}
var UNINITIALIZED_VALUE_instance;
function UNINITIALIZED_VALUE_getInstance() {
  return UNINITIALIZED_VALUE_instance;
}
function Pair(first, second) {
  this.f8_1 = first;
  this.g8_1 = second;
}
protoOf(Pair).toString = function () {
  return '(' + toString_0(this.f8_1) + ', ' + toString_0(this.g8_1) + ')';
};
protoOf(Pair).h8 = function () {
  return this.f8_1;
};
protoOf(Pair).i8 = function () {
  return this.g8_1;
};
protoOf(Pair).hashCode = function () {
  var result = this.f8_1 == null ? 0 : hashCode_0(this.f8_1);
  result = imul_0(result, 31) + (this.g8_1 == null ? 0 : hashCode_0(this.g8_1)) | 0;
  return result;
};
protoOf(Pair).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Pair))
    return false;
  if (!equals(this.f8_1, other.f8_1))
    return false;
  if (!equals(this.g8_1, other.g8_1))
    return false;
  return true;
};
function to(_this__u8e3s4, that) {
  return new Pair(_this__u8e3s4, that);
}
function waiting($this, pkg) {
  var tmp0 = $this.bb_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.hc_1 === pkg) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  var tmp0_safe_receiver = tmp$ret$0;
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.jc_1;
  return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
}
function app($this, scene) {
  var tmp0 = Scenes_getInstance().fe_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.first' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.ge_1 === scene) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
  }
  return tmp$ret$0;
}
function _get_sandC__bj7hqm($this) {
  var tmp = $this.kj_1;
  if (!(tmp == null))
    return tmp;
  else {
    throwUninitializedPropertyAccessException('sandC');
  }
}
function groove($this, x1, y1, x2, y2) {
  var tmp0 = x2 - x1;
  // Inline function 'kotlin.math.hypot' call
  var y = y2 - y1;
  var d = hypot(tmp0, y);
  if (d < 0.5)
    return Unit_instance;
  var nx = -(y2 - y1) / d;
  var ny = (x2 - x1) / d;
  $this.rj_1.rk_1 = Cap_BUTT_getInstance();
  $this.rj_1.ok_1 = -11910600;
  $this.rj_1.qk_1 = 40.0;
  _get_sandC__bj7hqm($this).dl(x1, y1, x2, y2, $this.rj_1);
  $this.rj_1.rk_1 = Cap_ROUND_getInstance();
  var inductionVariable = -2;
  if (inductionVariable <= 2)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      $this.rj_1.qk_1 = 3.4;
      $this.rj_1.ok_1 = -14936044;
      _get_sandC__bj7hqm($this).dl(x1 + nx * k * 8, y1 + ny * k * 8, x2 + nx * k * 8, y2 + ny * k * 8, $this.rj_1);
      $this.rj_1.qk_1 = 1.8;
      $this.rj_1.ok_1 = -7438232;
      var o = imul_0(k, 8) + 3.0;
      _get_sandC__bj7hqm($this).dl(x1 + nx * o, y1 + ny * o, x2 + nx * o, y2 + ny * o, $this.rj_1);
    }
     while (inductionVariable <= 2);
}
function freshSand($this) {
  var b = Companion_instance_17.el(numberToInt($this.sj_1), numberToInt($this.tj_1), Config_ARGB_8888_getInstance());
  $this.kj_1 = Canvas_init_$Create$(b);
  _get_sandC__bj7hqm($this).fl(-11910600);
  $this.jj_1 = b;
  var y = 6.0;
  while (y < $this.tj_1) {
    var px = 0.0;
    var py = y;
    var x = 8.0;
    while (x <= $this.sj_1) {
      var tmp = y;
      // Inline function 'kotlin.math.sin' call
      var x_0 = x * 0.018;
      var yy = tmp + Math.sin(x_0) * 7;
      $this.rj_1.qk_1 = 3.2;
      $this.rj_1.ok_1 = -14936044;
      _get_sandC__bj7hqm($this).dl(px, py, x, yy, $this.rj_1);
      $this.rj_1.qk_1 = 1.7;
      $this.rj_1.ok_1 = -7438232;
      _get_sandC__bj7hqm($this).dl(px, py + 3, x, yy + 3, $this.rj_1);
      px = x;
      py = yy;
      x = x + 8;
    }
    y = y + 8;
  }
  var _iterator__ex2g4s = $this.vj_1.g();
  while (_iterator__ex2g4s.h()) {
    var s = _iterator__ex2g4s.i();
    ringAround($this, s);
  }
}
function ringAround($this, s) {
  var x = s[0] * $this.sj_1;
  var y = s[1] * $this.tj_1;
  $this.rj_1.nk_1 = Style_FILL_getInstance();
  $this.rj_1.ok_1 = -11910600;
  _get_sandC__bj7hqm($this).gl(x, y, s[2] * 0.62 + 30, $this.rj_1);
  $this.rj_1.nk_1 = Style_STROKE_getInstance();
  var inductionVariable = 0;
  if (inductionVariable <= 3)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var r = s[2] * 0.62 + 4 + imul_0(k, 8);
      $this.rj_1.qk_1 = 3.2;
      $this.rj_1.ok_1 = -14936044;
      _get_sandC__bj7hqm($this).gl(x, y, r, $this.rj_1);
      $this.rj_1.qk_1 = 1.7;
      $this.rj_1.ok_1 = -7438232;
      _get_sandC__bj7hqm($this).gl(x, y, r + 3, $this.rj_1);
    }
     while (inductionVariable <= 3);
  $this.rj_1.nk_1 = Style_FILL_getInstance();
}
function _get_quote__c69uzv($this) {
  var tmp0 = $this.wj_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('quote', 1, tmp, AppScenes$_get_quote_$ref_157xig(), null);
  return tmp0.d1();
}
function bonsai($this, c, x, y, s, t) {
  // Inline function 'kotlin.math.sin' call
  var x_0 = t * 0.8;
  var b = Math.sin(x_0) * 3;
  $this.ql(-11915742, 22 * s);
  $this.rl(c, AppScenes$bonsai$lambda(x, y, s));
  $this.ql(-11915742, 11 * s);
  $this.rl(c, AppScenes$bonsai$lambda_0(x, s, y));
  $this.rl(c, AppScenes$bonsai$lambda_1(x, s, y));
  // Inline function 'kotlin.floatArrayOf' call
  var tmp = new Float32Array([82.0, -100.0, 54.0]);
  // Inline function 'kotlin.floatArrayOf' call
  var tmp_0 = new Float32Array([-72.0, -122.0, 56.0]);
  // Inline function 'kotlin.floatArrayOf' call
  var tmp_1 = new Float32Array([8.0, -150.0, 66.0]);
  // Inline function 'kotlin.floatArrayOf' call
  var tmp_2 = new Float32Array([-26.0, -178.0, 44.0]);
  // Inline function 'kotlin.floatArrayOf' call
  var tmp$ret$5 = new Float32Array([40.0, -140.0, 40.0]);
  var iterator = listOf_0([tmp, tmp_0, tmp_1, tmp_2, tmp$ret$5]).g();
  var index = 0;
  while (iterator.h()) {
    var q = index;
    index = index + 1 | 0;
    var v = iterator.i();
    var cx = x + v[0] * s + b * (1 + q * 0.2);
    var cy = y + v[1] * s;
    var r = v[2] * s;
    $this.sl(-15587814);
    c.tl(cx - r, cy - r * 0.42, cx + r, cy + r * 0.42, $this.hl_1);
    $this.ql(-11634100, 2.6);
    var inductionVariable = 0;
    if (inductionVariable <= 13)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var an = 3.141592653589793 * (1 + i / 13.0);
        // Inline function 'kotlin.math.cos' call
        var x1 = cx + Math.cos(an) * r * 0.8;
        // Inline function 'kotlin.math.sin' call
        var y1 = cy + Math.sin(an) * r * 0.3;
        // Inline function 'kotlin.math.cos' call
        var tmp$ret$8 = Math.cos(an);
        c.dl(x1, y1, x1 + tmp$ret$8 * 12 * s, y1 - 11 * s, $this.hl_1);
      }
       while (inductionVariable <= 13);
  }
}
function zenTouch($this, act, x, y) {
  $this.uj_1[0] = x;
  $this.uj_1[1] = y;
  $this.mj_1.vl($this.uj_1);
  var u = coerceIn($this.uj_1[0], 0.0, $this.sj_1);
  var v = coerceIn($this.uj_1[1], 0.0, $this.tj_1);
  if (act === 1 && $this.pj_1 < 5.0 && $this.nj_1 >= 0) {
    groove($this, $this.nj_1, $this.oj_1, u, v);
  }
  $this.nj_1 = u;
  $this.oj_1 = v;
  $this.pj_1 = 0.0;
  if (act === 2) {
    var _iterator__ex2g4s = $this.vj_1.g();
    while (_iterator__ex2g4s.h()) {
      var s = _iterator__ex2g4s.i();
      ringAround($this, s);
    }
  }
}
function _get_logo__d9xd6o($this) {
  var tmp0 = $this.yj_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('logo', 1, tmp, AppScenes$_get_logo_$ref_nfgxmz(), null);
  return tmp0.d1();
}
function rabbit($this, c, x, y, s, t, left) {
  c.wl();
  c.xl(x, y);
  c.yl(left ? -s : s, s);
  // Inline function 'kotlin.math.sin' call
  var x_0 = t * 9;
  var k = Math.sin(x_0);
  // Inline function 'kotlin.math.abs' call
  var tmp$ret$1 = Math.abs(k);
  c.xl(0.0, -tmp$ret$1 * 14);
  c.zl(k * 5);
  var fur = -3883330;
  $this.ql(fur, 14.0);
  c.dl(-34.0, 14.0, -58.0 - k * 14, 36.0, $this.hl_1);
  c.dl(30.0, 14.0, 50.0 + k * 14, 36.0, $this.hl_1);
  $this.sl(fur);
  c.tl(-54.0, -28.0, 44.0, 26.0, $this.hl_1);
  c.gl(-54.0, -4.0, 13.0, $this.hl_1);
  $this.sl(-5752224);
  c.tl(-14.0, -28.0, 40.0, 24.0, $this.hl_1);
  $this.sl(fur);
  c.gl(54.0, -34.0, 25.0, $this.hl_1);
  c.wl();
  c.am(-24 + k * 6, 48.0, -50.0);
  c.tl(38.0, -112.0, 54.0, -48.0, $this.hl_1);
  c.tl(56.0, -114.0, 72.0, -50.0, $this.hl_1);
  $this.sl(-5216128);
  c.tl(60.0, -104.0, 68.0, -58.0, $this.hl_1);
  c.bm();
  $this.sl(-16119796);
  c.gl(63.0, -38.0, 4.4, $this.hl_1);
  $this.sl(-5216128);
  c.gl(78.0, -32.0, 4.0, $this.hl_1);
  $this.ql(-2575256, 3.0);
  c.dl(24.0, 0.0, 58.0 + k * 6, 16.0, $this.hl_1);
  $this.sl(-2575256);
  c.gl(62.0 + k * 6, 20.0, 10.0, $this.hl_1);
  $this.sl(-1515312);
  c.gl(62.0 + k * 6, 20.0, 6.5, $this.hl_1);
  c.bm();
}
function sam$kotlin_Comparator$0_0(function_0) {
  this.cm_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_0).m7 = function (a, b) {
  return this.cm_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
  return this.m7(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).r1 = function () {
  return this.cm_1;
};
protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.r1(), other.r1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_0).hashCode = function () {
  return hashCode_0(this.r1());
};
function sam$kotlin_Comparator$0_1(function_0) {
  this.dm_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_1).m7 = function (a, b) {
  return this.dm_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
  return this.m7(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).r1 = function () {
  return this.dm_1;
};
protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.r1(), other.r1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_1).hashCode = function () {
  return hashCode_0(this.r1());
};
function AppScenes$quote$delegate$lambda$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = imul_0(a, 7919) % 97 | 0;
  var tmp$ret$2 = imul_0(b, 7919) % 97 | 0;
  return compareValues(tmp, tmp$ret$2);
}
function AppScenes$quote$delegate$lambda(this$0) {
  return function () {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = this$0.hj_1.em_1.km('quotes').mm().nm();
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (contains(element, '|')) {
        destination.e(element);
      }
    }
    var q = destination;
    var cal = Companion_instance_20.zm();
    var day = Companion_instance_21.bn(cal.n(1), cal.n(2) + 1 | 0, cal.n(5)).fn();
    // Inline function 'kotlin.collections.sortedBy' call
    var this_0 = get_indices_2(q);
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp = AppScenes$quote$delegate$lambda$lambda;
    var tmp$ret$4 = new sam$kotlin_Comparator$0_0(tmp);
    var order = sortedWith(this_0, tmp$ret$4);
    // Inline function 'kotlin.Long.times' call
    var tmp0_0 = multiply(day, fromInt(3));
    // Inline function 'kotlin.Long.rem' call
    var other = q.j();
    var tmp$ret$6 = modulo(tmp0_0, fromInt(other));
    // Inline function 'kotlin.let' call
    var it = split(q.n(order.n(convertToInt(tmp$ret$6))), ['|']);
    return to(it.n(0), it.n(1));
  };
}
function AppScenes$_get_quote_$ref_157xig() {
  return constructCallableReference(function (p0) {
    return _get_quote__c69uzv(p0);
  }, 1, 0, 0);
}
function zen$edge(this$0, $c, x1, y1, x2, y2, wd) {
  this$0.ql(-14019058, wd + 8);
  $c.dl(x1, y1, x2, y2, this$0.hl_1);
  this$0.ql(-9552346, wd);
  $c.dl(x1, y1, x2, y2, this$0.hl_1);
}
function zen$at(this$0, half, x, y) {
  this$0.uj_1[0] = x * this$0.sj_1;
  this$0.uj_1[1] = y * this$0.tj_1;
  this$0.lj_1.vl(this$0.uj_1);
  return (0.74 + 0.26 * y) * half / 500.0;
}
function AppScenes$zen$lambda(a, b) {
  // Inline function 'kotlin.comparisons.compareValuesBy' call
  var tmp = a[1];
  var tmp$ret$2 = b[1];
  return compareValues(tmp, tmp$ret$2);
}
function AppScenes$zen$lambda_0($x, $r, $y) {
  return function ($this$shape) {
    $this$shape.in($x - $r, $y + $r * 0.2);
    $this$shape.jn($x - $r * 0.95, $y - $r * 0.7, $x - $r * 0.2, $y - $r * 0.95, $x + $r * 0.25, $y - $r * 0.72);
    $this$shape.jn($x + $r * 0.8, $y - $r * 0.55, $x + $r * 1.05, $y - $r * 0.1, $x + $r, $y + $r * 0.2);
    $this$shape.kn($x, $y + $r * 0.5, $x - $r, $y + $r * 0.2);
    return Unit_instance;
  };
}
function AppScenes$zen$lambda_1($x, $k, $y) {
  return function ($this$shape) {
    $this$shape.in($x - 38 * $k, $y - 90 * $k);
    $this$shape.kn($x - 10 * $k, $y - 102 * $k, $x, $y - 124 * $k);
    $this$shape.kn($x + 10 * $k, $y - 102 * $k, $x + 38 * $k, $y - 90 * $k);
    $this$shape.ln();
    return Unit_instance;
  };
}
function AppScenes$bonsai$lambda($x, $y, $s) {
  return function ($this$shape) {
    $this$shape.in($x, $y);
    $this$shape.jn($x + 40 * $s, $y - 40 * $s, $x - 34 * $s, $y - 80 * $s, $x + 6 * $s, $y - 128 * $s);
    return Unit_instance;
  };
}
function AppScenes$bonsai$lambda_0($x, $s, $y) {
  return function ($this$shape) {
    $this$shape.in($x + 6 * $s, $y - 58 * $s);
    $this$shape.kn($x + 50 * $s, $y - 66 * $s, $x + 76 * $s, $y - 92 * $s);
    return Unit_instance;
  };
}
function AppScenes$bonsai$lambda_1($x, $s, $y) {
  return function ($this$shape) {
    $this$shape.in($x - 6 * $s, $y - 88 * $s);
    $this$shape.kn($x - 40 * $s, $y - 92 * $s, $x - 66 * $s, $y - 112 * $s);
    return Unit_instance;
  };
}
function AppScenes$logo$delegate$lambda(this$0) {
  return function () {
    return BitmapFactory_instance.mn(this$0.hj_1.em_1, 'zeet');
  };
}
function AppScenes$_get_logo_$ref_nfgxmz() {
  return constructCallableReference(function (p0) {
    return _get_logo__d9xd6o(p0);
  }, 1, 0, 1);
}
function AppScenes$pokedex$lambda($l, $y1, $s, $r) {
  return function ($this$shape) {
    $this$shape.in($l, $y1 + 168 * $s);
    $this$shape.nn($l + 270 * $s, $y1 + 168 * $s);
    $this$shape.nn($l + 330 * $s, $y1 + 122 * $s);
    $this$shape.nn($r, $y1 + 122 * $s);
    return Unit_instance;
  };
}
function AppScenes$pokedex$lambda_0($l, $s, $st, $r, $sb) {
  return function ($this$shape) {
    $this$shape.in($l + 36 * $s, $st);
    $this$shape.nn($r - 36 * $s, $st);
    $this$shape.nn($r - 36 * $s, $sb);
    $this$shape.nn($l + 76 * $s, $sb);
    $this$shape.nn($l + 36 * $s, $sb - 40 * $s);
    $this$shape.ln();
    return Unit_instance;
  };
}
function AppScenes$alarm$hand$lambda($x, $wd, $y, $r, $len) {
  return function ($this$shape) {
    $this$shape.in($x - $wd, $y + $r * 0.1);
    $this$shape.nn($x - $wd * 0.5, $y - $len * 0.75);
    $this$shape.kn($x - $wd * 2.4, $y - $len * 0.86, $x, $y - $len);
    $this$shape.kn($x + $wd * 2.4, $y - $len * 0.86, $x + $wd * 0.5, $y - $len * 0.75);
    $this$shape.nn($x + $wd, $y + $r * 0.1);
    $this$shape.ln();
    return Unit_instance;
  };
}
function alarm$hand($c, x, y, this$0, r, an, len, wd, col) {
  $c.wl();
  $c.am(an, x, y);
  this$0.sl(col);
  this$0.rl($c, AppScenes$alarm$hand$lambda(x, wd, y, r, len));
  $c.bm();
}
function AppScenes(ctx) {
  RetroScenes.call(this);
  this.hj_1 = ctx;
  this.ij_1 = null;
  this.jj_1 = null;
  this.lj_1 = new Matrix();
  this.mj_1 = new Matrix();
  this.nj_1 = -1.0;
  this.oj_1 = 0.0;
  this.pj_1 = 99.0;
  this.qj_1 = 0.0;
  this.rj_1 = new Paint(1);
  this.sj_1 = 520.0;
  this.tj_1 = 400.0;
  this.uj_1 = new Float32Array(2);
  var tmp = this;
  // Inline function 'kotlin.floatArrayOf' call
  var tmp_0 = new Float32Array([0.24, 0.3, 74.0]);
  // Inline function 'kotlin.floatArrayOf' call
  var tmp_1 = new Float32Array([0.74, 0.62, 50.0]);
  // Inline function 'kotlin.floatArrayOf' call
  var tmp$ret$2 = new Float32Array([0.63, 0.24, 34.0]);
  tmp.vj_1 = listOf_0([tmp_0, tmp_1, tmp$ret$2]);
  var tmp_2 = this;
  tmp_2.wj_1 = lazy(AppScenes$quote$delegate$lambda(this));
  this.xj_1 = Companion_getInstance_15().vn('serif', 2);
  var tmp_3 = this;
  tmp_3.yj_1 = lazy(AppScenes$logo$delegate$lambda(this));
  this.zj_1 = 0.0;
  this.ak_1 = 1.0;
  var tmp_4 = this;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_5 = ['.#......#.', '###....###', '.########.', '.#.####.#.', '.########.', '..######..', '..######..', '..#....#..'];
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_6 = ['....##....', '...####...', '..######..', '.#.####.#.', '##########', '.########.', '..######..', '...#..#...'];
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_7 = ['#........#', '##.####.##', '.########.', '.##.##.##.', '.########.', '#.######.#', '#..####..#', '...#..#...'];
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_8 = ['..#....#..', '..##..##..', '.########.', '.#.####.#.', '.###..###.', '.########.', '..######..', '..##..##..'];
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_9 = ['..........', '...####..#', '..######.#', '.#.####.##', '.#########', '.########.', '..######..', '...#..#...'];
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp_4.bk_1 = [tmp_5, tmp_6, tmp_7, tmp_8, tmp_9, ['....#.....', '...###....', '..#####...', '.#.###.#..', '.########.', '##########', '##########', '.#.#.#.#.#']];
  var tmp_10 = this;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp_10.ck_1 = ['#.#.#', '.###.'];
  this.dk_1 = Companion_instance_20.zm().n(6) % 6 | 0;
  this.ek_1 = 9.0;
  this.fk_1 = new RectF();
  this.gk_1 = 0.0;
  this.hk_1 = 0.0;
  this.ik_1 = listOf_0(['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']);
  this.jk_1 = Companion_getInstance_15().vn('serif', 0);
  this.kk_1 = 9.0;
  this.lk_1 = 0.0;
  this.mk_1 = 1.0;
}
protoOf(AppScenes).wn = function (c, s, w, y) {
  return this.xn(c, s, w / 2, y, 34.0, -7436138, w * 0.84);
};
protoOf(AppScenes).yn = function (s, size, max, face) {
  this.hl_1.tk_1 = face;
  this.hl_1.vk_1 = size;
  var out = ArrayList_init_$Create$();
  var cur = '';
  var _iterator__ex2g4s = split(s, [' ']).g();
  while (_iterator__ex2g4s.h()) {
    var word = _iterator__ex2g4s.i();
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    var this_0 = cur;
    if (charSequenceLength(this_0) === 0) {
      tmp = word;
    } else {
      tmp = cur + ' ' + word;
    }
    var n = tmp;
    var tmp_0;
    if (this.hl_1.zn(n) > max) {
      // Inline function 'kotlin.text.isNotEmpty' call
      var this_1 = cur;
      tmp_0 = charSequenceLength(this_1) > 0;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      out.e(cur);
      cur = word;
    } else {
      cur = n;
    }
  }
  // Inline function 'kotlin.text.isNotEmpty' call
  var this_2 = cur;
  if (charSequenceLength(this_2) > 0) {
    out.e(cur);
  }
  return out;
};
protoOf(AppScenes).ao = function (c, w, h, t) {
  if (this.jj_1 == null) {
    freshSand(this);
  }
  var y0 = this.bo(h);
  var big = h > 1700;
  var a1 = y0 + (h - y0) * (big ? 0.28 : 0.24);
  var a2 = h - (big ? 210 : 90);
  // Inline function 'kotlin.math.min' call
  var a = w * 0.47;
  var half = Math.min(a, 760.0);
  var m = w / 2;
  // Inline function 'kotlin.floatArrayOf' call
  var tmp = new Float32Array([0.0, 0.0, this.sj_1, 0.0, this.sj_1, this.tj_1, 0.0, this.tj_1]);
  // Inline function 'kotlin.floatArrayOf' call
  var tmp$ret$2 = new Float32Array([m - half * 0.74, a1, m + half * 0.74, a1, m + half, a2, m - half, a2]);
  this.lj_1.co(tmp, 0, tmp$ret$2, 0, 4);
  this.lj_1.do(this.mj_1);
  this.pj_1 = this.pj_1 + this.za_1;
  if (this.pj_1 > 5.0) {
    this.qj_1 = this.qj_1 + this.za_1 * 0.22;
    // Inline function 'kotlin.math.sin' call
    var x = this.qj_1 * 1.7;
    var tmp$ret$3 = Math.sin(x);
    var x_0 = this.sj_1 * (0.5 + 0.42 * tmp$ret$3);
    // Inline function 'kotlin.math.sin' call
    var x_1 = this.qj_1 * 2.3 + 1;
    var tmp$ret$4 = Math.sin(x_1);
    var y = this.tj_1 * (0.5 + 0.4 * tmp$ret$4);
    if (this.nj_1 >= 0) {
      groove(this, this.nj_1, this.oj_1, x_0, y);
    }
    this.nj_1 = x_0;
    this.oj_1 = y;
    var _iterator__ex2g4s = this.vj_1.g();
    while (_iterator__ex2g4s.h()) {
      var s = _iterator__ex2g4s.i();
      var tmp0 = x_0 - s[0] * this.sj_1;
      // Inline function 'kotlin.math.hypot' call
      var y_0 = y - s[1] * this.tj_1;
      if (hypot(tmp0, y_0) < s[2] * 0.62 + 44) {
        ringAround(this, s);
      }
    }
  }
  var tmp_0 = _get_quote__c69uzv(this).f8_1;
  // Inline function 'kotlin.math.min' call
  var a_0 = w * 0.8;
  var tmp$ret$6 = Math.min(a_0, 900.0);
  var iterator = take(this.yn(tmp_0, 38.0, tmp$ret$6, this.xj_1), 3).g();
  var index = 0;
  while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var l = iterator.i();
    this.xn(c, l, m, y0 + 50 + i * 48.0, 38.0, -5727612, w * 0.84, this.xj_1);
  }
  var warmth = this.pq_1 < 0.1 ? 0.72 : 1.0;
  c.wl();
  c.wq(this.lj_1);
  c.yq(ensureNotNull(this.jj_1), 0.0, 0.0, this.xq(0.86 * warmth));
  c.bm();
  zen$edge(this, c, m - half * 0.74, a1, m + half * 0.74, a1, 13.0);
  zen$edge(this, c, m - half * 0.74, a1, m - half, a2, 16.0);
  zen$edge(this, c, m + half * 0.74, a1, m + half, a2, 16.0);
  zen$edge(this, c, m - half, a2, m + half, a2, 26.0);
  // Inline function 'kotlin.collections.sortedBy' call
  var this_0 = this.vj_1;
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp_1 = AppScenes$zen$lambda;
  var tmp$ret$8 = new sam$kotlin_Comparator$0_1(tmp_1);
  var _iterator__ex2g4s_0 = sortedWith(this_0, tmp$ret$8).g();
  while (_iterator__ex2g4s_0.h()) {
    var s_0 = _iterator__ex2g4s_0.i();
    var k = zen$at(this, half, s_0[0], s_0[1]) * 1.45;
    var r = s_0[2] * k;
    var x_2 = this.uj_1[0];
    var y_1 = this.uj_1[1];
    this.sl(this.zq(0, 0.5));
    c.tl(x_2 - r, y_1 - r * 0.22, x_2 + r * 1.2, y_1 + r * 0.42, this.hl_1);
    this.sl(-1);
    this.hl_1.pk_1 = this.ar(x_2 - r * 0.3, y_1 - r * 0.6, r * 1.7, -9672606, -15724784, TileMode_CLAMP_getInstance());
    this.rl(c, AppScenes$zen$lambda_0(x_2, r, y_1));
    this.hl_1.pk_1 = null;
    if (s_0 === this.vj_1.n(0)) {
      bonsai(this, c, x_2, y_1 - r * 0.5, k * 1.25, t);
    }
  }
  var k_0 = zen$at(this, half, 0.88, 0.16) * 1.5;
  var x_3 = this.uj_1[0];
  var y_2 = this.uj_1[1];
  this.sl(-11185844);
  c.br(x_3 - 9 * k_0, y_2 - 52 * k_0, x_3 + 9 * k_0, y_2, this.hl_1);
  c.br(x_3 - 22 * k_0, y_2 - 8 * k_0, x_3 + 22 * k_0, y_2 + 5 * k_0, this.hl_1);
  c.br(x_3 - 24 * k_0, y_2 - 60 * k_0, x_3 + 24 * k_0, y_2 - 50 * k_0, this.hl_1);
  c.br(x_3 - 18 * k_0, y_2 - 92 * k_0, x_3 + 18 * k_0, y_2 - 60 * k_0, this.hl_1);
  this.rl(c, AppScenes$zen$lambda_1(x_3, k_0, y_2));
  var tmp_2;
  if (this.pq_1 < 0.1) {
    // Inline function 'kotlin.math.sin' call
    var x_4 = t * 4.1;
    tmp_2 = 0.8 + 0.15 * Math.sin(x_4);
  } else {
    tmp_2 = 0.2;
  }
  var on = tmp_2;
  this.cr(c, x_3, y_2 - 76 * k_0, 110 * k_0, 15245392, 0.5 * on);
  this.sl(this.zq(15773792, on));
  c.br(x_3 - 10 * k_0, y_2 - 87 * k_0, x_3 + 10 * k_0, y_2 - 65 * k_0, this.hl_1);
  if (this.nj_1 >= 0) {
    zen$at(this, half, this.nj_1 / this.sj_1, this.oj_1 / this.tj_1);
    var rx = this.uj_1[0];
    var ry = this.uj_1[1];
    this.ql(-8761808, 9.0);
    c.dl(rx, ry, rx + 90, ry - 190, this.hl_1);
    this.ql(-6657468, 8.0);
    c.dl(rx - 40, ry + 4, rx + 40, ry - 4, this.hl_1);
    this.ql(-6657468, 4.0);
    var inductionVariable = -2;
    if (inductionVariable <= 2)
      do {
        var q = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        c.dl(rx + q * 18.0, ry - q * 1.8, rx + q * 18.0, ry + 13 - q * 1.8, this.hl_1);
      }
       while (inductionVariable <= 2);
  }
};
protoOf(AppScenes).dr = function (c, w, h, t) {
  var big = h > 1700;
  var s = big ? 300.0 : 200.0;
  var x = w / 2;
  var y = big ? h * 0.66 : h * 0.66;
  // Inline function 'kotlin.math.sin' call
  var x_0 = t * 2.2;
  var beat = 1 + 0.012 * Math.sin(x_0);
  var n = waiting(this, 'com.cak3d.zeet');
  // Inline function 'kotlin.math.sin' call
  var x_1 = t * 1.6;
  var tmp$ret$1 = Math.sin(x_1);
  this.cr(c, x, y, s * (1.7 + 0.08 * tmp$ret$1), 12595440, 0.3);
  var inductionVariable = 0;
  if (inductionVariable <= 25)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var d = this.jl_1.n(i);
      var q = (t * (0.1 + 0.1 * d.gr_1) + d.er_1) % 1.0;
      var an = d.hr_1;
      var r = s * (1.02 + 0.75 * q);
      this.sl(this.zq((i % 4 | 0) === 0 ? 15775824 : 12599536, 0.75 * (1 - q)));
      // Inline function 'kotlin.math.cos' call
      var tmp = x + Math.cos(an) * r;
      // Inline function 'kotlin.math.sin' call
      var tmp$ret$3 = Math.sin(an);
      c.gl(tmp, y + tmp$ret$3 * r + 60 * q * q, (3 + 8 * d.gr_1) * (1 - q * 0.6), this.hl_1);
    }
     while (inductionVariable <= 25);
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 8)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var dx = (i_0 - 4 | 0) * s * 0.205;
      var k = (t * 0.13 + this.jl_1.n(i_0).er_1) % 1.0;
      var len = s * (0.06 + 0.34 * k * (0.4 + this.jl_1.n(i_0).gr_1));
      var yy = y + s * 0.93;
      this.ql(this.zq(11806952, 0.9 * (1 - k * k)), 11.0);
      c.dl(x + dx, yy, x + dx, yy + len, this.hl_1);
      this.sl(this.zq(13656319, 1 - k * k));
      c.gl(x + dx, yy + len, 9.0, this.hl_1);
    }
     while (inductionVariable_0 <= 8);
  var tmp_0 = _get_logo__d9xd6o(this);
  var tmp_1 = new RectF(x - s * beat, y - s * beat, x + s * beat, y + s * beat);
  // Inline function 'kotlin.apply' call
  var this_0 = this.xq(0.86);
  this_0.yk_1 = BlendMode_LIGHTEN_getInstance();
  c.ir(tmp_0, null, tmp_1, this_0);
  this.pl_1.yk_1 = null;
  var g = t % 4.0 / 4.0;
  if (g < 0.35) {
    // Inline function 'kotlin.math.sin' call
    var x_2 = g / 0.35 * 3.141592653589793;
    var k_0 = Math.sin(x_2);
    var sx = x - s * 0.6 + s * 0.8 * g / 0.35;
    var sy = y - s * 0.72;
    this.ql(this.zq(16773320, k_0), 4.0);
    c.dl(sx - 22 * k_0, sy, sx + 22 * k_0, sy, this.hl_1);
    c.dl(sx, sy - 22 * k_0, sx, sy + 22 * k_0, this.hl_1);
  }
  var inductionVariable_1 = 0;
  if (inductionVariable_1 <= 3)
    do {
      var i_1 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      var q_0 = (t * 0.07 + i_1 * 0.25) % 1.0;
      var tmp_2 = (i_1 % 2 | 0) === 0 ? -1 : 1;
      var tmp0 = w * 0.4;
      // Inline function 'kotlin.math.min' call
      var b = s * 1.38;
      var tmp_3 = x + tmp_2 * Math.min(tmp0, b);
      // Inline function 'kotlin.math.sin' call
      var x_3 = t * 0.8 + i_1;
      var bx = tmp_3 + Math.sin(x_3) * 12;
      var by = y + s * 1.25 - q_0 * s * 2.4;
      // Inline function 'kotlin.math.sin' call
      var x_4 = q_0 * 3.141592653589793;
      var al = Math.sin(x_4) * 0.85;
      var bw2 = 46.0 + imul_0(16, i_1 % 3 | 0);
      this.ql(this.zq((i_1 % 2 | 0) === 0 ? 12599536 : 9137398, al), 4.0);
      c.jr(bx - bw2, by - 26, bx + bw2, by + 26, 26.0, 26.0, this.hl_1);
      var inductionVariable_2 = -1;
      if (inductionVariable_2 <= 1)
        do {
          var k_1 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          // Inline function 'kotlin.math.sin' call
          var x_5 = t * 5 - k_1;
          // Inline function 'kotlin.math.max' call
          var b_0 = Math.sin(x_5);
          var tmp$ret$11 = Math.max(0.0, b_0);
          this.sl(this.zq(15259903, al * (0.4 + 0.6 * tmp$ret$11)));
          c.gl(bx + imul_0(k_1, 20), by, 5.5, this.hl_1);
        }
         while (inductionVariable_2 <= 1);
    }
     while (inductionVariable_1 <= 3);
  if (n > 0) {
    this.sl(-2606486);
    c.gl(x + s * 0.86, y - s * 0.86, 44.0, this.hl_1);
    this.xn(c, n > 99 ? '99' : '' + n, x + s * 0.86, y - s * 0.86 + 18, 50.0, -3850, 70.0, Companion_getInstance_15().tn_1);
  }
  this.zj_1 = y;
  this.ak_1 = s;
};
protoOf(AppScenes).kr = function (c, w, h, t) {
  var big = h > 1700;
  var s = big ? 1.42 : 0.92;
  var dw = 300 * s;
  var y1 = this.bo(h) + (big ? 60 : 24);
  var x = w / 2;
  var l = x - dw;
  var r = x + dw;
  var tmp0 = 840 * s;
  // Inline function 'kotlin.math.min' call
  var b = h - y1 - (big ? 90 : 36);
  var dh = Math.min(tmp0, b);
  var b_0 = y1 + dh;
  var n = waiting(this, 'io.github.realcak3d.pokedex');
  this.sl(-11923944);
  c.jr(l, y1, r, b_0, 44 * s, 44 * s, this.hl_1);
  this.ql(-4705730, 5.0);
  c.jr(l, y1, r, b_0, 44 * s, 44 * s, this.hl_1);
  var ly = y1 + 84 * s;
  this.gk_1 = l + 92 * s;
  this.hk_1 = ly;
  // Inline function 'kotlin.math.sin' call
  var x_0 = t * 1.7;
  var pulse = 0.7 + 0.3 * Math.sin(x_0);
  this.cr(c, this.gk_1, ly, 120 * s, 3844328, 0.45 * pulse);
  this.sl(-5722956);
  c.gl(this.gk_1, ly, 56 * s, this.hl_1);
  this.sl(-1);
  this.hl_1.pk_1 = this.ar(this.gk_1 - 14 * s, ly - 14 * s, 58 * s, this.lr(1994400, 8048888, pulse), -16110520, TileMode_CLAMP_getInstance());
  c.gl(this.gk_1, ly, 45 * s, this.hl_1);
  this.hl_1.pk_1 = null;
  this.sl(this.zq(14677503, 0.8));
  c.gl(this.gk_1 - 16 * s, ly - 16 * s, 9 * s, this.hl_1);
  var tmp;
  if (n > 0) {
    // Inline function 'kotlin.math.sin' call
    var x_1 = t * 5;
    tmp = Math.sin(x_1) > 0;
  } else {
    tmp = false;
  }
  // Inline function 'kotlin.booleanArrayOf' call
  var on = booleanArrayOf([tmp, this.ab_1.nr_1, this.ab_1.mr_1 > 20]);
  var inductionVariable = 0;
  if (inductionVariable <= 2)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var cx = l + (186 + imul_0(i, 42) | 0) * s;
      // Inline function 'kotlin.intArrayOf' call
      var col = (new Int32Array([15747658, 15779912, 5949544]))[i];
      if (on[i]) {
        this.cr(c, cx, y1 + 52 * s, 30 * s, col, 0.7);
      }
      this.sl(on[i] ? -16777216 | col : this.lr(col, 0, 0.72));
      c.gl(cx, y1 + 52 * s, 12 * s, this.hl_1);
    }
     while (inductionVariable <= 2);
  this.ql(-8511958, 5.0);
  this.rl(c, AppScenes$pokedex$lambda(l, y1, s, r));
  var st = y1 + 200 * s;
  var sb = b_0 - 210 * s;
  this.sl(-10592152);
  this.rl(c, AppScenes$pokedex$lambda_0(l, s, st, r, sb));
  this.fk_1.sr(l + 66 * s, st + 30 * s, r - 66 * s, sb - 46 * s);
  var g = this.fk_1;
  c.wl();
  c.tr(g);
  this.sl(this.lr(396296, 1847842, this.nq_1));
  c.ur(g, this.hl_1);
  var gr = g.rr_1 - 62 * s;
  var tmp0_0 = 11.0 * s;
  // Inline function 'kotlin.math.min' call
  var b_1 = (gr - g.pr_1 - 56 * s) / 9.0;
  var px = Math.min(tmp0_0, b_1);
  this.ek_1 = this.ek_1 + this.za_1;
  if (this.nq_1 < 0.5) {
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 14)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var d = this.jl_1.n(i_0);
        this.sl(this.zq(11065504, 0.5));
        c.br(g.or_1 + d.er_1 * g.vr(), g.pr_1 + 60 * s + d.fr_1 * (gr - g.pr_1) * 0.5, g.or_1 + d.er_1 * g.vr() + 4, g.pr_1 + 60 * s + d.fr_1 * (gr - g.pr_1) * 0.5 + 4, this.hl_1);
      }
       while (inductionVariable_0 <= 14);
  }
  this.sl(-13741514);
  c.br(g.or_1, gr, g.qr_1, g.rr_1, this.hl_1);
  var inductionVariable_1 = 0;
  if (inductionVariable_1 <= 9)
    do {
      var i_1 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      this.tw(c, this.ck_1, g.or_1 + i_1 * g.vr() / 9, gr - 12 * s, 5 * s, 5147224);
    }
     while (inductionVariable_1 <= 9);
  // Inline function 'kotlin.intArrayOf' call
  var cols = new Int32Array([14725200, 7387360, 11567320, 8439920, 14712928, 9476264]);
  var low = this.ab_1.mr_1 <= 20;
  // Inline function 'kotlin.math.sin' call
  var x_2 = t * 0.35;
  var walk = Math.sin(x_2);
  var cx_0 = g.uw() + walk * g.vr() * 0.3;
  var tmp_0;
  if (this.ek_1 < 1.2) {
    // Inline function 'kotlin.math.sin' call
    var x_3 = this.ek_1 * 8;
    // Inline function 'kotlin.math.abs' call
    var x_4 = Math.sin(x_3);
    tmp_0 = Math.abs(x_4) * 60 * s;
  } else if (low) {
    tmp_0 = 0.0;
  } else {
    // Inline function 'kotlin.math.sin' call
    var x_5 = t * 3.4;
    // Inline function 'kotlin.math.abs' call
    var x_6 = Math.sin(x_5);
    tmp_0 = Math.abs(x_6) * 12 * s;
  }
  var hop = tmp_0;
  var tmp_1 = this.bk_1[this.dk_1];
  var tmp_2 = cx_0 - 5 * px;
  var tmp_3 = gr - 8 * px - hop;
  var tmp_4 = cols[this.dk_1];
  // Inline function 'kotlin.math.cos' call
  var x_7 = t * 0.35;
  var tmp$ret$12 = Math.cos(x_7);
  this.vw(c, tmp_1, tmp_2, tmp_3, px, tmp_4, tmp$ret$12 < 0);
  if (this.ek_1 < 1.4) {
    this.ww(c, cx_0 + 60 * s, gr - 9.5 * px - 40 * s * this.ek_1, 12 * s, -2069888);
  }
  var mono = Companion_getInstance_15().un_1;
  this.xw(c, format('No.%03d', [Companion_instance_20.zm().n(6)]), g.or_1 + 14 * s, g.pr_1 + 38 * s, 28 * s, -6502256, 200 * s, mono, Align_LEFT_getInstance());
  this.xw(c, 'HP ' + this.ab_1.mr_1, g.qr_1 - 14 * s, g.pr_1 + 38 * s, 28 * s, low ? -2068400 : -6502256, 200 * s, mono, Align_RIGHT_getInstance());
  this.xn(c, n > 0 ? '' + n + ' waiting in Pokedex' : low ? 'Feeling sleepy...' : this.nq_1 < 0.5 ? 'Out for a night walk' : 'Exploring in the sun', g.uw(), g.rr_1 - 20 * s, 25 * s, -4662104, g.vr() * 0.94, mono);
  var inductionVariable_2 = 0;
  if (inductionVariable_2 <= 7)
    do {
      var i_2 = inductionVariable_2;
      inductionVariable_2 = inductionVariable_2 + 1 | 0;
      this.sl(this.zq(0, 0.16));
      c.br(g.or_1, g.pr_1 + i_2 * g.yw() / 8, g.qr_1, g.pr_1 + (i_2 + 0.4) * g.yw() / 8, this.hl_1);
    }
     while (inductionVariable_2 <= 7);
  c.bm();
  var dy = b_0 - 104 * s;
  var dx = r - 124 * s;
  this.sl(-15263972);
  c.jr(dx - 24 * s, dy - 70 * s, dx + 24 * s, dy + 70 * s, 8.0, 8.0, this.hl_1);
  c.jr(dx - 70 * s, dy - 24 * s, dx + 70 * s, dy + 24 * s, 8.0, 8.0, this.hl_1);
  this.ql(-12303282, 3.0);
  c.gl(dx, dy, 13 * s, this.hl_1);
  this.sl(-14935004);
  c.gl(l + 84 * s, dy - 20 * s, 34 * s, this.hl_1);
  this.ql(-12303282, 3.0);
  c.gl(l + 84 * s, dy - 20 * s, 34 * s, this.hl_1);
  var inductionVariable_3 = 0;
  if (inductionVariable_3 <= 1)
    do {
      var i_3 = inductionVariable_3;
      inductionVariable_3 = inductionVariable_3 + 1 | 0;
      this.sl(i_3 === 0 ? -7722444 : -14004598);
      c.jr(l + (150 + imul_0(i_3, 76) | 0) * s, dy - 44 * s, l + (208 + imul_0(i_3, 76) | 0) * s, dy - 32 * s, 6.0, 6.0, this.hl_1);
    }
     while (inductionVariable_3 <= 1);
  this.sl(-14269398);
  c.jr(l + 150 * s, dy - 10 * s, l + 290 * s, dy + 62 * s, 8.0, 8.0, this.hl_1);
  var k = System_instance.zw();
  this.xn(c, DateFormat_getInstance().bx(this.hj_1).cx(new Date_0(k)), l + 220 * s, dy + 36 * s, 27 * s, -6502256, 126 * s, mono);
};
protoOf(AppScenes).dx = function (c, w, h, t) {
  var big = h > 1700;
  var r = big ? 290.0 : 180.0;
  var x = w / 2;
  var y = big ? h * 0.635 : h * 0.6;
  this.kk_1 = this.kk_1 + this.za_1;
  this.lk_1 = y;
  this.mk_1 = r;
  var inductionVariable = 0;
  if (inductionVariable <= 3)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      this.il_1.ex();
      var f = true;
      var an = 0.0;
      while (an < 6.2831855 * 1.5) {
        var q = r * (0.9 + an * 0.19);
        // Inline function 'kotlin.math.cos' call
        var x_0 = an + k * 6.2831855 / 4 + t * 0.05;
        var px = x + Math.cos(x_0) * q;
        // Inline function 'kotlin.math.sin' call
        var x_1 = an + k * 6.2831855 / 4 + t * 0.05;
        var py = y + Math.sin(x_1) * q * 0.94;
        if (f) {
          this.il_1.in(px, py);
        } else {
          this.il_1.nn(px, py);
        }
        f = false;
        an = an + 0.16;
      }
      // Inline function 'kotlin.intArrayOf' call
      var tmp$ret$2 = new Int32Array([9064648, 13134474, 3844248, 11569224]);
      this.ql(this.zq(tmp$ret$2[k], 0.34), 3.0);
      c.fx(this.il_1, this.hl_1);
    }
     while (inductionVariable <= 3);
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 9)
    do {
      var i = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var d = this.jl_1.n(i);
      var q_0 = (t * 0.03 + d.er_1) % 1.0;
      var an_0 = d.hr_1 + q_0 * 4;
      var e = r * (1.2 + 1.6 * (1 - q_0));
      // Inline function 'kotlin.math.cos' call
      var sx = x + Math.cos(an_0) * e;
      // Inline function 'kotlin.math.sin' call
      var sy = y + Math.sin(an_0) * e;
      // Inline function 'kotlin.math.sin' call
      var x_2 = q_0 * 3.141592653589793;
      var al = Math.sin(x_2) * 0.6;
      c.wl();
      c.am(q_0 * 300 + d.hr_1 * 50, sx, sy);
      if ((i % 3 | 0) === 0) {
        this.ww(c, sx, sy, 11.0, this.zq(13127792, al));
      } else if ((i % 3 | 0) === 1) {
        this.ql(this.zq(12626152, al), 2.6);
        c.jr(sx - 13, sy - 19, sx + 13, sy + 19, 5.0, 5.0, this.hl_1);
        this.sl(this.zq(12626152, al));
        c.gl(sx, sy, 4.5, this.hl_1);
      } else {
        this.ql(this.zq(5949624, al), 2.6);
        c.dl(sx - 12, sy, sx + 12, sy, this.hl_1);
        c.dl(sx, sy - 12, sx, sy + 12, this.hl_1);
      }
      c.bm();
    }
     while (inductionVariable_0 <= 9);
  var gold = -4681652;
  this.ql(gold, 6.0);
  var inductionVariable_1 = 0;
  var last = big ? 3 : 1;
  if (inductionVariable_1 <= last)
    do {
      var k_0 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      c.tl(x - 9, y - r * 1.32 - 34 - imul_0(k_0, 30), x + 9, y - r * 1.32 - 4 - imul_0(k_0, 30), this.hl_1);
    }
     while (!(k_0 === last));
  this.ql(gold, 11.0);
  c.gl(x, y - r * 1.2, r * 0.12, this.hl_1);
  this.sl(gold);
  c.br(x - r * 0.07, y - r * 1.1, x + r * 0.07, y - r * 0.98, this.hl_1);
  this.cr(c, x, y, r * 1.35, 8014008, 0.3);
  this.sl(-1);
  this.hl_1.pk_1 = this.ar(x - r * 0.3, y - r * 0.3, r * 1.4, -13885884, -16317170, TileMode_CLAMP_getInstance());
  c.gl(x, y, r, this.hl_1);
  this.hl_1.pk_1 = null;
  this.ql(-9547226, r * 0.1);
  c.gl(x, y, r, this.hl_1);
  this.ql(-2575256, r * 0.035);
  c.gl(x, y, r * 1.02, this.hl_1);
  var cal = Companion_instance_20.zm();
  var mn = cal.n(12) + cal.n(13) / 60.0;
  var hr = cal.n(10) + mn / 60;
  var at = this.ij_1;
  var tmp;
  if (!(at == null)) {
    // Inline function 'kotlin.Long.div' call
    var this_0 = subtract(at, System_instance.zw());
    tmp = toNumber(this_0) / 3600000.0;
  } else {
    tmp = 99.0;
  }
  var left = tmp;
  if (0.0 <= left ? left <= 12.0 : false) {
    this.ql(-11878228, r * 0.045);
    c.gx(x - r * 0.88, y - r * 0.88, x + r * 0.88, y + r * 0.88, hr * 30 - 90, left * 30, false, this.hl_1);
  }
  var inductionVariable_2 = 0;
  if (inductionVariable_2 <= 11)
    do {
      var i_0 = inductionVariable_2;
      inductionVariable_2 = inductionVariable_2 + 1 | 0;
      var an_1 = i_0 * 6.2831855 / 12;
      var tmp_0 = this.ik_1.n(i_0);
      // Inline function 'kotlin.math.sin' call
      var tmp_1 = x + Math.sin(an_1) * r * 0.72;
      // Inline function 'kotlin.math.cos' call
      var tmp$ret$8 = Math.cos(an_1);
      this.xn(c, tmp_0, tmp_1, y - tmp$ret$8 * r * 0.72 + r * 0.055, r * 0.15, -2569036, 999.0, this.jk_1);
    }
     while (inductionVariable_2 <= 11);
  alarm$hand(c, x, y, this, r, hr * 30, r * 0.46, r * 0.032, -1516352);
  alarm$hand(c, x, y, this, r, mn * 6, r * 0.66, r * 0.022, -2575256);
  if (this.za_1 > 0) {
    this.ql(-3646856, 3.0);
    var sa = cal.n(13) * 6.2831855 / 60;
    // Inline function 'kotlin.math.sin' call
    var tmp_2 = x + Math.sin(sa) * r * 0.7;
    // Inline function 'kotlin.math.cos' call
    var tmp$ret$10 = Math.cos(sa);
    c.dl(x, y, tmp_2, y - tmp$ret$10 * r * 0.7, this.hl_1);
  }
  this.sl(-2575256);
  c.gl(x, y, r * 0.045, this.hl_1);
  var q_1 = t * 0.055 % 1.0;
  var an_2 = q_1 * 6.2831855;
  // Inline function 'kotlin.math.cos' call
  var tmp_3 = x + Math.cos(an_2) * r * 1.42;
  // Inline function 'kotlin.math.sin' call
  var tmp_4 = y + Math.sin(an_2) * r * 1.3;
  var tmp_5;
  if (this.kk_1 < 1.0) {
    // Inline function 'kotlin.math.sin' call
    var x_3 = this.kk_1 * 3.141592653589793;
    tmp_5 = Math.sin(x_3) * 120;
  } else {
    tmp_5 = 0.0;
  }
  var tmp_6 = tmp_4 - tmp_5;
  var tmp_7 = r / 250.0;
  // Inline function 'kotlin.math.sin' call
  var tmp$ret$14 = Math.sin(an_2);
  rabbit(this, c, tmp_3, tmp_6, tmp_7, t, tmp$ret$14 > 0);
  var ty = y + r * 1.62;
  var tmp_8;
  if (big) {
    tmp_8 = ty + 30;
  } else {
    // Inline function 'kotlin.math.min' call
    var a = h - 88;
    tmp_8 = Math.min(a, ty);
  }
  var mid = tmp_8;
  if (!(at == null)) {
    this.xn(c, 'Next alarm  ' + Phone_instance.lx(this.hj_1, at), x, mid, big ? 54.0 : 40.0, -2046324, w * 0.84, this.jk_1);
    this.xn(c, Phone_instance.mx(at), x, mid + (big ? 58 : 44), big ? 38.0 : 30.0, -10829652, w * 0.8);
  } else {
    this.xn(c, 'Tap for AlarmMEing', x, mid, big ? 48.0 : 38.0, -5728064, w * 0.8, this.jk_1);
  }
};
protoOf(AppScenes).nx = function (scene, act, x, y, w, h, t) {
  switch (scene) {
    case 8:
      zenTouch(this, act, x, y);
      break;
    case 23:
      var tmp;
      if (act === 0) {
        var tmp0 = x - w / 2;
        // Inline function 'kotlin.math.hypot' call
        var y_0 = y - this.zj_1;
        tmp = hypot(tmp0, y_0) < this.ak_1 * 1.05;
      } else {
        tmp = false;
      }

      if (tmp) {
        var tmp1_safe_receiver = this.fb_1;
        if (tmp1_safe_receiver == null)
          null;
        else
          tmp1_safe_receiver(ensureNotNull(app(this, scene).ie_1));
      }

      break;
    case 24:
      if (act === 0) {
        var tmp0_0 = x - this.gk_1;
        // Inline function 'kotlin.math.hypot' call
        var y_1 = y - this.hk_1;
        if (hypot(tmp0_0, y_1) < 90) {
          var tmp2_safe_receiver = this.fb_1;
          if (tmp2_safe_receiver == null)
            null;
          else
            tmp2_safe_receiver(ensureNotNull(app(this, scene).ie_1));
        } else {
          if (this.fk_1.ox(x, y)) {
            if (this.ek_1 < 1.2)
              this.dk_1 = (this.dk_1 + 1 | 0) % 6 | 0;
            this.ek_1 = 0.0;
          }
        }
      }

      break;
    case 25:
      if (act === 0) {
        var tmp0_1 = x - w / 2;
        // Inline function 'kotlin.math.hypot' call
        var y_2 = y - this.lk_1;
        if (hypot(tmp0_1, y_2) < this.mk_1 * 0.9) {
          var tmp3_safe_receiver = this.fb_1;
          if (tmp3_safe_receiver == null)
            null;
          else
            tmp3_safe_receiver(ensureNotNull(app(this, scene).ie_1));
        } else {
          this.kk_1 = 0.0;
        }
      }

      break;
    default:
      protoOf(RetroScenes).nx.call(this, scene, act, x, y, w, h, t);
      break;
  }
};
function Companion_11() {
  Companion_instance_11 = this;
  this.c11_1 = listOf_0(['Stacked', 'One line', 'Hands', 'Digital segments', 'Dot matrix', 'Words', 'Minute ring', 'Small']);
  this.d11_1 = listOf_0(['Thin', 'Light', 'Bold', 'Narrow', 'Serif', 'Typewriter', 'Code', 'Script', 'Handwritten', 'Small caps']);
  this.e11_1 = listOf_0(['sans-serif-thin', 'sans-serif-light', 'sans-serif-black', 'sans-serif-condensed-light', 'serif', 'serif-monospace', 'monospace', 'cursive', 'casual', 'sans-serif-smallcaps']);
  this.f11_1 = -4181976;
  this.g11_1 = -3554610;
  this.h11_1 = -7041638;
  var tmp = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp.i11_1 = new Int32Array([119, 36, 93, 109, 46, 107, 123, 37, 127, 111]);
  var tmp_0 = this;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp_0.j11_1 = ['EHHHHHE', '4C4444E', 'EH1248V', 'EH161HE', '26AIV22', 'VGU11HE', '68GUHHE', 'V124888', 'EHHEHHE', 'EHHF12C'];
  this.k11_1 = listOf_0(['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']);
  this.l11_1 = listOf_0(['', '', 'twenty', 'thirty', 'forty', 'fifty']);
}
protoOf(Companion_11).m11 = function (h, m) {
  return to(this.k11_1.n(h % 12 | 0), m === 0 ? "o'clock" : m < 10 ? 'oh ' + this.k11_1.n(m) : m < 20 ? this.k11_1.n(m) : (m % 10 | 0) === 0 ? this.l11_1.n(m / 10 | 0) : this.l11_1.n(m / 10 | 0) + ' ' + this.k11_1.n(m % 10 | 0));
};
var Companion_instance_11;
function Companion_getInstance_11() {
  if (Companion_instance_11 == null)
    new Companion_11();
  return Companion_instance_11;
}
function setFont($this, id) {
  if (!(id === $this.q11_1)) {
    $this.q11_1 = id;
    $this.p11_1 = Companion_getInstance_15().vn(Companion_getInstance_11().e11_1.n(coerceIn_0(id, get_indices_2(Companion_getInstance_11().e11_1))), 0);
  }
}
function text($this, c, s, x, y, size, color, max) {
  $this.o11_1.nk_1 = Style_FILL_getInstance();
  $this.o11_1.tk_1 = $this.p11_1;
  $this.o11_1.uk_1 = Align_CENTER_getInstance();
  $this.o11_1.ok_1 = color;
  $this.o11_1.vk_1 = size;
  var wide = $this.o11_1.zn(s);
  if (wide > max)
    $this.o11_1.vk_1 = size * max / wide;
  c.t11(s, x, y, $this.o11_1);
}
function stroke($this, color, w) {
  $this.o11_1.nk_1 = Style_STROKE_getInstance();
  $this.o11_1.qk_1 = w;
  $this.o11_1.rk_1 = Cap_ROUND_getInstance();
  $this.o11_1.ok_1 = color;
}
function d($this, col) {
  return Color_instance.w11(255, numberToInt((col >> 16 & 255) * $this.r11_1), numberToInt((col >> 8 & 255) * $this.r11_1), numberToInt((col & 255) * $this.r11_1));
}
function _get_red__e6fxnk($this) {
  return $this.s11_1 === -4181976;
}
function hands($this, c, x, y, r, h, m, main, soft, accent) {
  var inductionVariable = 0;
  if (inductionVariable < 12)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var a = i * 3.141592653589793 / 6;
      var q = (i % 3 | 0) === 0;
      stroke($this, q ? main : soft, q ? 6.0 : 3.0);
      var r1 = r * (q ? 0.86 : 0.92);
      // Inline function 'kotlin.math.sin' call
      var tmp = x + Math.sin(a) * r1;
      // Inline function 'kotlin.math.cos' call
      var tmp_0 = y - Math.cos(a) * r1;
      // Inline function 'kotlin.math.sin' call
      var tmp_1 = x + Math.sin(a) * r;
      // Inline function 'kotlin.math.cos' call
      var tmp$ret$3 = Math.cos(a);
      c.dl(tmp, tmp_0, tmp_1, y - tmp$ret$3 * r, $this.o11_1);
    }
     while (inductionVariable < 12);
  var am = m * 3.141592653589793 / 30;
  var ah = ((h % 12 | 0) + m / 60.0) * 3.141592653589793 / 6;
  stroke($this, main, r * 0.05);
  // Inline function 'kotlin.math.sin' call
  var tmp_2 = x + Math.sin(ah) * r * 0.5;
  // Inline function 'kotlin.math.cos' call
  var tmp$ret$5 = Math.cos(ah);
  c.dl(x, y, tmp_2, y - tmp$ret$5 * r * 0.5, $this.o11_1);
  stroke($this, accent, r * 0.03);
  // Inline function 'kotlin.math.sin' call
  var tmp_3 = x + Math.sin(am) * r * 0.78;
  // Inline function 'kotlin.math.cos' call
  var tmp$ret$7 = Math.cos(am);
  c.dl(x, y, tmp_3, y - tmp$ret$7 * r * 0.78, $this.o11_1);
  $this.o11_1.nk_1 = Style_FILL_getInstance();
  c.gl(x, y, r * 0.045, $this.o11_1);
}
function segments($this, c, x, y, u, hh, mm, main, accent) {
  var gap = u * 0.42;
  var colon = u * 0.5;
  var n = hh.length + mm.length | 0;
  var dx = {_v: x - (n * u + (n - 2 | 0) * gap + colon + gap) / 2};
  var g = u * 0.11;
  // Inline function 'kotlin.text.forEach' call
  var inductionVariable = 0;
  while (inductionVariable < charSequenceLength(hh)) {
    var element = charSequenceGet(hh, inductionVariable);
    inductionVariable = inductionVariable + 1 | 0;
    segments$digit($this, u, dx, y, g, gap, c, element, main);
  }
  $this.o11_1.nk_1 = Style_FILL_getInstance();
  $this.o11_1.ok_1 = main;
  var cx = dx._v - gap / 2 + colon / 2 - gap * 0.05;
  c.gl(cx, y + u * 0.6, u * 0.07, $this.o11_1);
  c.gl(cx, y + u * 1.3, u * 0.07, $this.o11_1);
  dx._v = dx._v + colon;
  // Inline function 'kotlin.text.forEach' call
  var inductionVariable_0 = 0;
  while (inductionVariable_0 < charSequenceLength(mm)) {
    var element_0 = charSequenceGet(mm, inductionVariable_0);
    inductionVariable_0 = inductionVariable_0 + 1 | 0;
    segments$digit($this, u, dx, y, g, gap, c, element_0, accent);
  }
  return y + u * 1.9;
}
function matrix($this, c, x, y, s, str, col) {
  // Inline function 'kotlin.text.sumOf' call
  var sum = 0;
  var inductionVariable = 0;
  while (inductionVariable < charSequenceLength(str)) {
    var element = charSequenceGet(str, inductionVariable);
    inductionVariable = inductionVariable + 1 | 0;
    var tmp = sum;
    var tmp_0 = element === _Char___init__impl__6a9atx(58) ? 1 : 5;
    sum = tmp + (tmp_0 + (typeof 1 === 'number' ? 1 : THROW_CCE()) | 0) | 0;
  }
  var cols = sum - 1 | 0;
  var dx = x - (cols - 1 | 0) * s / 2;
  $this.o11_1.nk_1 = Style_FILL_getInstance();
  $this.o11_1.ok_1 = col;
  var inductionVariable_0 = 0;
  var last = str.length;
  $l$loop: while (inductionVariable_0 < last) {
    var ch = charCodeAt(str, inductionVariable_0);
    inductionVariable_0 = inductionVariable_0 + 1 | 0;
    if (ch === _Char___init__impl__6a9atx(58)) {
      c.gl(dx, y + 2 * s, s * 0.33, $this.o11_1);
      c.gl(dx, y + 4 * s, s * 0.33, $this.o11_1);
      dx = dx + 2 * s;
      continue $l$loop;
    }
    var r = Companion_getInstance_11().j11_1[Char__minus_impl_a2frrh(ch, _Char___init__impl__6a9atx(48))];
    var inductionVariable_1 = 0;
    if (inductionVariable_1 <= 6)
      do {
        var j = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        // Inline function 'kotlin.let' call
        var it = digitToInt(charCodeAt(r, j), 36);
        var v = charCodeAt(r, j) === _Char___init__impl__6a9atx(69) ? 14 : charCodeAt(r, j) === _Char___init__impl__6a9atx(86) ? 31 : it;
        var inductionVariable_2 = 0;
        if (inductionVariable_2 <= 4)
          do {
            var i = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            if ((v >> (4 - i | 0) & 1) === 1) {
              c.gl(dx + i * s, y + j * s, s * 0.33, $this.o11_1);
            }
          }
           while (inductionVariable_2 <= 4);
      }
       while (inductionVariable_1 <= 6);
    dx = dx + 6 * s;
  }
  return y + 6 * s + s * 0.4;
}
function segments$digit$s(b, $c, this$0, bit, x1, y1, x2, y2) {
  if ((b >> bit & 1) === 1) {
    $c.dl(x1, y1, x2, y2, this$0.o11_1);
  }
}
function segments$digit(this$0, $u, dx, $y, g, gap, $c, ch, col) {
  var b = Companion_getInstance_11().i11_1[Char__minus_impl_a2frrh(ch, _Char___init__impl__6a9atx(48))];
  stroke(this$0, col, $u * 0.085);
  var l = dx._v;
  var r = dx._v + $u;
  var t = $y;
  var m = $y + $u * 0.95;
  var e = $y + $u * 1.9;
  segments$digit$s(b, $c, this$0, 0, l + g, t, r - g, t);
  segments$digit$s(b, $c, this$0, 1, l, t + g, l, m - g);
  segments$digit$s(b, $c, this$0, 2, r, t + g, r, m - g);
  segments$digit$s(b, $c, this$0, 3, l + g, m, r - g, m);
  segments$digit$s(b, $c, this$0, 4, l, m + g, l, e - g);
  segments$digit$s(b, $c, this$0, 5, r, m + g, r, e - g);
  segments$digit$s(b, $c, this$0, 6, l + g, e, r - g, e);
  dx._v = dx._v + ($u + gap);
}
function Clock(ctx) {
  Companion_getInstance_11();
  this.n11_1 = ctx;
  this.o11_1 = new Paint(1);
  this.p11_1 = Companion_getInstance_15().sn_1;
  this.q11_1 = -1;
  this.r11_1 = 1.0;
  this.s11_1 = 0;
}
protoOf(Clock).x11 = function () {
  return d(this, _get_red__e6fxnk(this) ? -5232092 : -3554610);
};
protoOf(Clock).y11 = function () {
  return d(this, _get_red__e6fxnk(this) ? -7722458 : -7041638);
};
protoOf(Clock).z11 = function () {
  return d(this, this.s11_1);
};
protoOf(Clock).a12 = function (c, x, top, w, tall, style, font) {
  setFont(this, font);
  var main = this.x11();
  var soft = this.y11();
  var accent = this.z11();
  var cal = Companion_instance_20.zm();
  var hour = cal.n(11);
  var min = cal.n(12);
  var h12 = (hour % 12 | 0) === 0 ? 12 : hour % 12 | 0;
  var hh = DateFormat_getInstance().b12(this.n11_1) ? format('%02d', [hour]) : h12.toString();
  var mm = format('%02d', [min]);
  var y;
  switch (style) {
    case 1:
      var s = tall ? 330.0 : 225.0;
      y = top + s * 0.85;
      text(this, c, hh + ':' + mm, x, y, s, main, w * 0.84);
      y = y + 24;
      break;
    case 2:
      var r = tall ? 250.0 : 132.0;
      var cy = top + r;
      hands(this, c, x, cy, r, hour, min, main, soft, accent);
      y = cy + r + 14;
      break;
    case 3:
      var u = tall ? 142.0 : 92.0;
      y = segments(this, c, x, top + 20, u, hh, mm, main, accent) + 18;
      break;
    case 4:
      var tmp;
      if (tall) {
        matrix(this, c, x, top, 34.0, hh, main);
        tmp = matrix(this, c, x, top + 290.0, 34.0, mm, accent) + 14;
      } else {
        tmp = matrix(this, c, x, top + 10, 21.0, hh + ':' + mm, main) + 14;
      }

      y = tmp;
      break;
    case 5:
      var _destruct__k2r9zo = Companion_getInstance_11().m11(hour, min);
      var a = _destruct__k2r9zo.h8();
      var b = _destruct__k2r9zo.i8();
      var s_0 = tall ? 185.0 : 105.0;
      text(this, c, a, x, top + s_0, s_0, main, w * 0.84);
      y = top + s_0 * 2.02;
      text(this, c, b, x, y, s_0, accent, w * 0.84);
      y = y + s_0 * 0.22;
      break;
    case 6:
      var r_0 = tall ? 270.0 : 135.0;
      var cy_0 = top + r_0;
      stroke(this, d(this, -14014672), 5.0);
      c.gl(x, cy_0, r_0, this.o11_1);
      stroke(this, accent, 8.0);
      c.gx(x - r_0, cy_0 - r_0, x + r_0, cy_0 + r_0, -90.0, min * 6.0, false, this.o11_1);
      var s_1 = r_0 * 0.74;
      text(this, c, hh + ':' + mm, x, cy_0 + s_1 * 0.34, s_1, main, r_0 * 1.55);
      y = cy_0 + r_0 + 14;
      break;
    case 7:
      var s_2 = tall ? 150.0 : 120.0;
      y = top + s_2;
      text(this, c, hh + ':' + mm, x, y, s_2, main, w * 0.7);
      y = y + 8;
      break;
    default:
      if (tall) {
        text(this, c, hh, x, top + 285, 380.0, main, w * 0.8);
        y = top + 610;
        text(this, c, mm, x, y, 380.0, accent, w * 0.8);
        y = y + 26;
      } else {
        y = top + 190;
        text(this, c, hh + ' ' + mm, x, y, 225.0, main, w * 0.8);
        y = y + 24;
      }

      break;
  }
  return y;
};
protoOf(Clock).c12 = function (c, x, top, list, size, font, max, col) {
  setFont(this, font === 0 ? 1 : font);
  var y = top;
  var _iterator__ex2g4s = list.g();
  while (_iterator__ex2g4s.h()) {
    var l = _iterator__ex2g4s.i();
    y = y + size * 1.42;
    text(this, c, l, x, y, size, col, max);
  }
  return y;
};
protoOf(Clock).d12 = function (c, x, top, list, size, font, max, col, $super) {
  col = col === VOID ? this.y11() : col;
  return $super === VOID ? this.c12(c, x, top, list, size, font, max, col) : $super.c12.call(this, c, x, top, list, size, font, max, col);
};
protoOf(Clock).e12 = function (c, x, y, s, icons) {
  // Inline function 'kotlin.math.min' call
  var a = icons.j();
  var n = Math.min(a, 7);
  var gap = s * 1.6;
  var more = icons.j() - n | 0;
  var ix = x - ((n - 1 | 0) + (more > 0 ? 1 : 0) | 0) * gap / 2;
  this.o11_1.nk_1 = Style_FILL_getInstance();
  this.o11_1.wk_1 = new PorterDuffColorFilter(this.y11(), Mode_SRC_IN_getInstance());
  this.o11_1.xk_1 = true;
  var inductionVariable = 0;
  if (inductionVariable < n)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      c.ir(icons.n(i).ic_1, null, new RectF(ix - s / 2, y, ix + s / 2, y + s), this.o11_1);
      ix = ix + gap;
    }
     while (inductionVariable < n);
  this.o11_1.wk_1 = null;
  if (more > 0) {
    setFont(this, 1);
    text(this, c, '+' + more, ix, y + s * 0.82, s * 0.85, this.y11(), 90.0);
  }
  return y + s;
};
protoOf(Clock).f12 = function (c, x, y, s, tr, at) {
  setFont(this, 1);
  var tmp;
  // Inline function 'kotlin.text.isEmpty' call
  var this_0 = tr.h12_1;
  if (charSequenceLength(this_0) === 0) {
    tmp = tr.g12_1;
  } else {
    tmp = tr.g12_1 + '  -  ' + tr.h12_1;
  }
  text(this, c, tmp, x, y + s, s * 0.92, this.y11(), s * 17);
  var by = y + s * 2.5;
  var r = s * 0.5;
  this.o11_1.nk_1 = Style_FILL_getInstance();
  this.o11_1.ok_1 = this.y11();
  var q = new Path();
  // Inline function 'kotlin.intArrayOf' call
  var indexedObject = new Int32Array([-1, 1]);
  var inductionVariable = 0;
  var last = indexedObject.length;
  while (inductionVariable < last) {
    var k = indexedObject[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var bx = x + k * s * 3;
    q.ex();
    q.in(bx + k * r, by);
    q.nn(bx - k * r * 0.6, by - r * 0.8);
    q.nn(bx - k * r * 0.6, by + r * 0.8);
    q.ln();
    c.fx(q, this.o11_1);
    c.br(bx + k * r - 3, by - r * 0.8, bx + k * r + 3, by + r * 0.8, this.o11_1);
    at(k < 0 ? 'prev' : 'next', bx, by);
  }
  this.o11_1.ok_1 = this.z11();
  if (tr.i12_1) {
    c.br(x - r * 0.75, by - r, x - r * 0.2, by + r, this.o11_1);
    c.br(x + r * 0.2, by - r, x + r * 0.75, by + r, this.o11_1);
  } else {
    q.ex();
    q.in(x - r * 0.7, by - r);
    q.nn(x + r, by);
    q.nn(x - r * 0.7, by + r);
    q.ln();
    c.fx(q, this.o11_1);
  }
  at('play', x, by);
  return y + s * 3.3;
};
function scrubLabel($this, c, w, y) {
  // Inline function 'kotlin.math.abs' call
  var x = $this.iq_1;
  if (Math.abs(x) < 0.05)
    return Unit_instance;
  var m = numberToInt($this.mq_1 * 60);
  var hh = (m / 60 | 0) % 24 | 0;
  var s = format('%d:%02d %s', [(hh % 12 | 0) === 0 ? 12 : hh % 12 | 0, m % 60 | 0, hh < 12 ? 'AM' : 'PM']);
  $this.xn(c, s, w / 2, y, 44.0, -4607554);
}
function heavens($this, c, w, h, t, hy) {
  var y0 = $this.bo(h) - 40;
  if ($this.nq_1 < 0.6) {
    $this.o10(c, w, h, t, 90, hy / h * 0.96);
  }
  var col = $this.lr($this.lr(1055288, 3964084, $this.nq_1), 13658172, $this.oq_1 * 0.85);
  var k = 0.18 + 0.34 * $this.nq_1 + 0.3 * $this.oq_1;
  $this.sl(-1);
  var tmp = $this.hl_1;
  var tmp_0 = $this.zq(col, 0.0);
  // Inline function 'kotlin.math.min' call
  var tmp$ret$0 = Math.min(0.75, k);
  tmp.pk_1 = $this.z10(0.0, y0, 0.0, hy, tmp_0, $this.zq(col, tmp$ret$0), TileMode_CLAMP_getInstance());
  c.br(-40.0, y0, w + 40, hy + 4, $this.hl_1);
  $this.hl_1.pk_1 = null;
  var f = ($this.mq_1 - $this.gq_1) / ($this.hq_1 - $this.gq_1);
  if (-0.04 <= f ? f <= 1.04 : false) {
    var x = w * (0.1 + 0.8 * f);
    // Inline function 'kotlin.math.sin' call
    var x_0 = coerceIn(f, 0.0, 1.0) * 3.141592653589793;
    var y = hy - Math.sin(x_0) * (hy - y0) * 0.74 + (!(0.0 <= f ? f <= 1.0 : false) ? 60.0 : 0.0);
    var sun = $this.lr(16767120, 16747082, $this.oq_1);
    $this.cr(c, x, y, 290.0, sun, 0.42);
    $this.sl($this.lr(sun, 0, 0.1));
    c.gl(x, y, 56.0, $this.hl_1);
  } else {
    var night = 24 - ($this.hq_1 - $this.gq_1);
    var q = ($this.mq_1 - $this.hq_1 + 24) % 24 / night;
    var tmp_1 = w * (0.1 + 0.8 * q);
    // Inline function 'kotlin.math.sin' call
    var x_1 = q * 3.141592653589793;
    var tmp$ret$2 = Math.sin(x_1);
    $this.tz(c, tmp_1, hy - tmp$ret$2 * (hy - y0) * 0.74, 48.0, 0.9);
  }
}
function ridge($this, c, w, h, y, amp, seed, col, edge) {
  var r = new Random_1(fromInt(seed));
  var n = 7;
  var tmp = 0;
  var tmp_0 = n + 1 | 0;
  var tmp_1 = new Float32Array(tmp_0);
  while (tmp < tmp_0) {
    var tmp_2 = tmp;
    tmp_1[tmp_2] = y - amp * (0.25 + 0.75 * r.l12()) * ((tmp_2 % 2 | 0) === 0 ? 0.45 : 1.0);
    tmp = tmp + 1 | 0;
  }
  var ys = tmp_1;
  $this.sl(col);
  $this.rl(c, DayScenes$ridge$lambda(h, n, w, ys, r));
  $this.ql(edge, 3.0);
  c.fx($this.il_1, $this.hl_1);
}
function Tower(x, w, h, roof, far) {
  this.m12_1 = x;
  this.n12_1 = w;
  this.o12_1 = h;
  this.p12_1 = roof;
  this.q12_1 = far;
}
function DayScenes$ridge$lambda($h, $n, $w, $ys, $r) {
  return function ($this$shape) {
    $this$shape.in(-40.0, $h + 40);
    var inductionVariable = 0;
    var tmp;
    if (inductionVariable <= $n) {
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var x = -40.0 + ($w + 80) * i / $n;
        $this$shape.nn(x, $ys[i]);
        if (i < $n) {
          var x2 = x + ($w + 80) / $n;
          $this$shape.nn(x + (x2 - x) * 0.45, $ys[i] * 0.55 + $ys[i + 1 | 0] * 0.45 + 14 * ($r.l12() - 0.5));
        }
      }
       while (!(i === $n));
      tmp = Unit_instance;
    }
    $this$shape.nn($w + 40, $h + 40);
    $this$shape.ln();
    return Unit_instance;
  };
}
function valley$lit(this$0, dark, day) {
  return this$0.lr(this$0.lr(dark, day, this$0.nq_1 * 0.8), 9062968, this$0.oq_1 * 0.35);
}
function valley$gy(g, x) {
  // Inline function 'kotlin.math.sin' call
  var x_0 = x * 0.0052 + 1.1;
  return g + Math.sin(x_0) * 34.0;
}
function DayScenes$skyline$lambda($b, $road, $y) {
  return function ($this$shape) {
    $this$shape.in($b.m12_1, $road);
    $this$shape.nn($b.m12_1, $y);
    var tmp;
    switch ($b.p12_1) {
      case 0:
        $this$shape.nn($b.m12_1 + $b.n12_1 / 2, $y - 34);
        $this$shape.nn($b.m12_1 + $b.n12_1, $y);
        tmp = Unit_instance;
        break;
      case 1:
        $this$shape.nn($b.m12_1 + $b.n12_1 * 0.3, $y);
        $this$shape.nn($b.m12_1 + $b.n12_1 * 0.3, $y - 22);
        $this$shape.nn($b.m12_1 + $b.n12_1 * 0.7, $y - 22);
        $this$shape.nn($b.m12_1 + $b.n12_1 * 0.7, $y);
        $this$shape.nn($b.m12_1 + $b.n12_1, $y);
        tmp = Unit_instance;
        break;
      default:
        $this$shape.nn($b.m12_1 + $b.n12_1, $y);
        tmp = Unit_instance;
        break;
    }
    $this$shape.nn($b.m12_1 + $b.n12_1, $road);
    return Unit_instance;
  };
}
function DayScenes$skyline$lambda_0($x, $y) {
  return function ($this$shape) {
    $this$shape.in($x - 20, $y - 14);
    $this$shape.nn($x - 12, $y - 30);
    $this$shape.nn($x + 12, $y - 30);
    $this$shape.nn($x + 22, $y - 14);
    $this$shape.ln();
    return Unit_instance;
  };
}
function DayScenes$skyline$lambda_1($x, $dir, $y) {
  return function ($this$shape) {
    $this$shape.in($x + imul_0($dir, 36), $y - 8);
    $this$shape.nn($x + imul_0($dir, 170), $y - 20);
    $this$shape.nn($x + imul_0($dir, 170), $y + 16);
    $this$shape.nn($x + imul_0($dir, 36), $y);
    $this$shape.ln();
    return Unit_instance;
  };
}
function DayScenes() {
  PlayScenes.call(this);
  this.gq_1 = 6.5;
  this.hq_1 = 18.5;
  this.iq_1 = 0.0;
  this.jq_1 = false;
  this.kq_1 = 0.0;
  this.lq_1 = 9.0;
  this.mq_1 = 12.0;
  this.nq_1 = 1.0;
  this.oq_1 = 0.0;
  this.pq_1 = 1.0;
  this.qq_1 = emptyList();
  this.rq_1 = 0.0;
  var tmp = this;
  // Inline function 'kotlin.floatArrayOf' call
  tmp.sq_1 = new Float32Array([0.18, 0.11, 0.07, 0.05, 0.06, 0.14, 0.3, 0.42, 0.38, 0.34, 0.33, 0.33, 0.33, 0.33, 0.34, 0.36, 0.42, 0.52, 0.62, 0.68, 0.66, 0.58, 0.44, 0.3]);
  var tmp_0 = this;
  // Inline function 'kotlin.floatArrayOf' call
  tmp_0.tq_1 = new Float32Array([0.2, 0.12, 0.08, 0.08, 0.12, 0.3, 0.6, 1.0, 1.0, 0.7, 0.55, 0.6, 0.65, 0.6, 0.65, 0.8, 1.0, 1.0, 0.9, 0.7, 0.55, 0.45, 0.4, 0.3]);
  var tmp_1 = this;
  var tmp_2 = 0;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_3 = Array(3);
  while (tmp_2 < 3) {
    tmp_3[tmp_2] = new Float32Array(2400);
    tmp_2 = tmp_2 + 1 | 0;
  }
  tmp_1.uq_1 = tmp_3;
  this.vq_1 = new Int32Array(3);
}
protoOf(DayScenes).tx = function (scene) {
  var cal = Companion_instance_20.zm();
  if (!this.jq_1) {
    this.lq_1 = this.lq_1 + this.za_1;
    if (this.lq_1 > 2.5) {
      var tmp = this;
      var tmp_0 = this.iq_1;
      // Inline function 'kotlin.math.exp' call
      var x = -this.za_1 * 1.4;
      tmp.iq_1 = tmp_0 * Math.exp(x);
    }
  }
  var own = scene === 16 || scene === 17;
  this.mq_1 = ((cal.n(11) + cal.n(12) / 60.0 + (own ? this.iq_1 : 0.0)) % 24.0 + 24.0) % 24.0;
  var f = (this.mq_1 - this.gq_1) / (this.hq_1 - this.gq_1);
  var tmp_1 = this;
  var tmp_2;
  if (0.0 <= f ? f <= 1.0 : false) {
    // Inline function 'kotlin.math.sin' call
    var x_0 = f * 3.141592653589793;
    tmp_2 = Math.sin(x_0);
  } else {
    // Inline function 'kotlin.math.abs' call
    var x_1 = this.mq_1 - this.gq_1;
    // Inline function 'kotlin.let' call
    var it = Math.abs(x_1);
    // Inline function 'kotlin.math.min' call
    var b = 24 - it;
    var tmp0 = Math.min(it, b);
    // Inline function 'kotlin.math.abs' call
    var x_2 = this.mq_1 - this.hq_1;
    // Inline function 'kotlin.let' call
    var it_0 = Math.abs(x_2);
    // Inline function 'kotlin.math.min' call
    var b_0 = 24 - it_0;
    // Inline function 'kotlin.math.min' call
    var b_1 = Math.min(it_0, b_0);
    // Inline function 'kotlin.math.min' call
    var b_2 = Math.min(tmp0, b_1) / 3.0;
    tmp_2 = -Math.min(1.0, b_2);
  }
  tmp_1.pq_1 = tmp_2;
  this.nq_1 = coerceIn((this.pq_1 + 0.12) / 0.42, 0.0, 1.0);
  var tmp_3 = this;
  // Inline function 'kotlin.math.pow' call
  var this_0 = this.pq_1 / 0.22;
  // Inline function 'kotlin.math.exp' call
  var x_3 = -Math.pow(this_0, 2);
  tmp_3.oq_1 = Math.exp(x_3);
};
protoOf(DayScenes).ux = function (on) {
  var n = on ? 1 - this.nq_1 : 0.0;
  var d = on ? this.oq_1 * 0.8 : 0.0;
  this.ml_1[0] = (1 - 0.3 * n) * (1 + 0.22 * d);
  this.ml_1[1] = (1 - 0.2 * n) * (1 - 0.06 * d);
  this.ml_1[2] = (1 + 0.04 * n) * (1 - 0.24 * d);
};
protoOf(DayScenes).vx = function (c, w, h) {
  var tmp0 = this.oq_1 * 0.5;
  // Inline function 'kotlin.math.max' call
  var b = this.nq_1 * 0.3;
  var k = Math.max(tmp0, b);
  if (k < 0.03)
    return Unit_instance;
  var y0 = this.hz(h);
  var y1 = h * 0.9;
  var col = this.lr(2908050, 13131834, this.oq_1);
  this.sl(-1);
  this.hl_1.pk_1 = this.z10(0.0, y0, 0.0, y1, this.zq(col, 0.0), this.zq(col, k), TileMode_CLAMP_getInstance());
  c.br(-40.0, y0, w + 40, h + 40, this.hl_1);
  this.hl_1.pk_1 = null;
};
protoOf(DayScenes).wx = function (c, w, h, t, ev) {
  var hy = h > 1700 ? h * 0.76 : h * 0.74;
  heavens(this, c, w, h, t, hy);
  ridge(this, c, w, h, hy, 230.0, 5, valley$lit(this, 790562, 3493996), valley$lit(this, 2897240, 8297656));
  ridge(this, c, w, h, hy + 26, 130.0, 8, valley$lit(this, 527128, 2506828), valley$lit(this, 2370632, 6193288));
  if (this.nq_1 > 0.25) {
    this.mz(c, w, h, t, 8.0, 2);
  }
  var lake = hy + 40;
  this.sl(valley$lit(this, 395798, 2180702));
  c.br(-40.0, lake, w + 40, h + 40, this.hl_1);
  var f = (this.mq_1 - this.gq_1) / (this.hq_1 - this.gq_1);
  var gxs = (0.0 <= f ? f <= 1.0 : false) ? w * (0.1 + 0.8 * f) : w * 0.5;
  var shine = this.lr(this.lr(9345984, 16769184, this.nq_1), 16751194, this.oq_1);
  var inductionVariable = 0;
  if (inductionVariable <= 16)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var y = lake + 14 + i * 13.0;
      var tmp = 26 + imul_0(i, 9) | 0;
      // Inline function 'kotlin.math.sin' call
      var x = t * 1.3 + i * 1.9;
      var half = tmp * (0.7 + 0.3 * Math.sin(x));
      var tmp_0 = 0.45 - i * 0.02;
      var tmp0 = this.nq_1;
      // Inline function 'kotlin.math.max' call
      var b = this.oq_1;
      var tmp$ret$1 = Math.max(tmp0, b);
      this.ql(this.zq(shine, tmp_0 * (0.45 + 0.55 * tmp$ret$1)), 3.5);
      var tmp_1 = gxs - half;
      // Inline function 'kotlin.math.sin' call
      var x_0 = t + i;
      var tmp_2 = tmp_1 + Math.sin(x_0) * 10;
      var tmp_3 = gxs + half;
      // Inline function 'kotlin.math.sin' call
      var x_1 = t + i;
      var tmp$ret$3 = Math.sin(x_1);
      c.dl(tmp_2, y, tmp_3 + tmp$ret$3 * 10, y, this.hl_1);
    }
     while (inductionVariable <= 16);
  var g = h - 190.0;
  this.t10(c, w, h, g, 34.0, 0.0052, 1.1, -16777216 | valley$lit(this, 263690, 1849894), 0.2 + 0.25 * this.nq_1);
  var _iterator__ex2g4s = listOf_0([to(0.07, 1.1), to(0.17, 0.8), to(0.93, 1.2), to(0.84, 0.9)]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var x_2 = _destruct__k2r9zo.h8();
    var s = _destruct__k2r9zo.i8();
    this.u10(c, x_2 * w, valley$gy(g, x_2 * w) + 14, s);
  }
  this.vz(c, w * 0.36, valley$gy(g, w * 0.36) + 16, t, this.nq_1 < 0.5, false);
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 5)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var k = (t * 0.08 + i_0 / 6.0) % 1.0;
      var tmp_4 = 0.22 * (1 - k);
      // Inline function 'kotlin.math.min' call
      var b_0 = k * 6;
      var tmp$ret$4 = Math.min(1.0, b_0);
      this.sl(this.zq(10465478, tmp_4 * tmp$ret$4));
      var tmp_5 = w * 0.36 + 34 + 26 * k;
      // Inline function 'kotlin.math.sin' call
      var x_3 = k * 5 + t * 0.3;
      var tmp$ret$5 = Math.sin(x_3);
      c.gl(tmp_5 + tmp$ret$5 * 12, valley$gy(g, w * 0.36) - 130 - k * 170, 7 + 20 * k, this.hl_1);
    }
     while (inductionVariable_0 <= 5);
  if (this.nq_1 > 0.35) {
    var inductionVariable_1 = 0;
    if (inductionVariable_1 <= 4)
      do {
        var i_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var d = this.jl_1.n(i_1 + 40 | 0);
        var tmp_6 = w * (0.5 + 0.3 * d.er_1);
        // Inline function 'kotlin.math.sin' call
        var x_4 = t * 0.06 + d.hr_1;
        var x_5 = tmp_6 + Math.sin(x_4) * 50;
        var y_0 = valley$gy(g, x_5) + 30 + 50 * d.fr_1;
        var tmp_7;
        // Inline function 'kotlin.math.sin' call
        var x_6 = t * 0.5 + d.hr_1;
        if (Math.sin(x_6) > 0) {
          tmp_7 = 7.0;
        } else {
          tmp_7 = -5.0;
        }
        var dip = tmp_7;
        this.sl(this.lr(11051932, 5261384, this.oq_1 * 0.5));
        c.tl(x_5 - 24, y_0 - 32, x_5 + 24, y_0, this.hl_1);
        c.gl(x_5 - 14, y_0 - 28, 10.0, this.hl_1);
        c.gl(x_5 + 10, y_0 - 30, 11.0, this.hl_1);
        this.sl(-14015448);
        c.tl(x_5 + 18, y_0 - 30 + dip, x_5 + 38, y_0 - 14 + dip, this.hl_1);
        this.ql(-14015448, 4.0);
        c.dl(x_5 - 12, y_0 - 2, x_5 - 12, y_0 + 10, this.hl_1);
        c.dl(x_5 + 12, y_0 - 2, x_5 + 12, y_0 + 10, this.hl_1);
      }
       while (inductionVariable_1 <= 4);
  } else {
    this.pz(c, w, h, t, 14);
  }
  this.wz(c, w, g + 30, t, 9.0, false);
  if (ev >= 0.0)
    if (this.nq_1 > 0.35) {
      this.qz(c, w, this.bo(h) + 190, ev, 5, -9537404, 24.0, false);
    } else {
      this.rz(c, w, h, ev);
    }
  scrubLabel(this, c, w, this.bo(h) + 40);
};
protoOf(DayScenes).xx = function (c, w, h, t, ev) {
  heavens(this, c, w, h, t, h - 190.0);
  this.yx(c, w, h, t);
  if (ev >= 0.0) {
    var x = -80 + (w + 160) * ev;
    var y = this.bo(h) + 60 + 60 * ev;
    this.sl(-7696480);
    c.jr(x - 26, y - 4, x + 26, y + 4, 4.0, 4.0, this.hl_1);
    this.ql(-7696480, 5.0);
    c.dl(x - 4, y, x - 16, y + 14, this.hl_1);
    c.dl(x - 24, y, x - 32, y - 12, this.hl_1);
    // Inline function 'kotlin.math.sin' call
    var x_0 = t * 9;
    if (Math.sin(x_0) > 0.3) {
      this.cr(c, x, y + 4, 22.0, 16730682, 0.9);
    }
  }
  scrubLabel(this, c, w, this.bo(h) + 40);
};
protoOf(DayScenes).yx = function (c, w, h, t) {
  var road = h - 190.0;
  var tall = (road - this.bo(h)) * 0.72;
  if (!(this.rq_1 === w + h)) {
    this.rq_1 = w + h;
    var r = new Random_1(new Long(21, 0));
    var l = ArrayList_init_$Create$();
    var _iterator__ex2g4s = listOf_0([true, false]).g();
    while (_iterator__ex2g4s.h()) {
      var far = _iterator__ex2g4s.i();
      var x = -20.0;
      while (x < w + 20) {
        var tw = (far ? 70 : 100) + r.r12(80);
        // Inline function 'kotlin.math.sin' call
        var x_0 = coerceIn(x / w, 0.0, 1.0) * 3.141592653589793;
        var hump = 0.55 + 0.45 * Math.sin(x_0);
        l.e(new Tower(x, tw, tall * hump * (far ? 0.55 + 0.45 * r.l12() : 0.25 + 0.5 * r.l12()), r.r12(5), far));
        x = x + (tw + (far ? 0 : 8 + r.r12(30) | 0));
      }
    }
    this.qq_1 = l;
  }
  var hr = numberToInt(this.mq_1) % 24 | 0;
  var share = this.sq_1[hr] + (this.sq_1[(hr + 1 | 0) % 24 | 0] - this.sq_1[hr]) * (this.mq_1 % 1.0);
  var _iterator__ex2g4s_0 = listOf_0([true, false]).g();
  while (_iterator__ex2g4s_0.h()) {
    var far_0 = _iterator__ex2g4s_0.i();
    fill(this.vq_1, 0);
    var iterator = this.qq_1.g();
    var index = 0;
    $l$loop: while (iterator.h()) {
      var i = index;
      index = index + 1 | 0;
      var b = iterator.i();
      if (!(b.q12_1 === far_0))
        continue $l$loop;
      var y = road - b.o12_1;
      var body = this.lr(far_0 ? 724508 : 329486, far_0 ? 3821672 : 2371646, this.nq_1 * 0.8);
      this.sl(this.lr(body, 8012856, this.oq_1 * 0.25));
      c.br(b.m12_1, y, b.m12_1 + b.n12_1, road + 10, this.hl_1);
      this.ql(this.zq(this.lr(3818600, 9085112, this.nq_1), 0.8), 2.4);
      this.rl(c, DayScenes$skyline$lambda(b, road, y));
      if (b.p12_1 === 2) {
        c.dl(b.m12_1 + b.n12_1 / 2, y, b.m12_1 + b.n12_1 / 2, y - 56, this.hl_1);
        // Inline function 'kotlin.math.sin' call
        var x_1 = t * 2 + i;
        if (Math.sin(x_1) > 0) {
          this.cr(c, b.m12_1 + b.n12_1 / 2, y - 58, 20.0, 16730682, 0.9);
        }
      }
      var step = far_0 ? 19.0 : 25.0;
      var wy = y + 22;
      var row = 0;
      while (wy < road - 26) {
        var wx = b.m12_1 + 14;
        var col = 0;
        while (wx < b.m12_1 + b.n12_1 - 10) {
          // Inline function 'kotlin.let' call
          var it = ((imul_0(i, 7919) + imul_0(row, 104729) | 0) + imul_0(col, 1299709) | 0) % 1000 | 0;
          var q = ((imul_0(it, it) + imul_0(37, it) | 0) % 1000 | 0) / 1000.0;
          if (q < share) {
            var g = ((i + imul_0(row, 3) | 0) + col | 0) % 7 | 0;
            var k = g < 4 ? 0 : g < 6 ? 1 : 2;
            var n = this.vq_1[k];
            if ((n + 2 | 0) < 2400) {
              this.uq_1[k][n] = wx;
              this.uq_1[k][n + 1 | 0] = wy;
              this.vq_1[k] = n + 2 | 0;
            }
          }
          wx = wx + step;
          col = col + 1 | 0;
        }
        wy = wy + step * 1.25;
        row = row + 1 | 0;
      }
    }
    var glowing = 1 - this.nq_1 * 0.55;
    var inductionVariable = 0;
    if (inductionVariable <= 2)
      do {
        var k_0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.intArrayOf' call
        var tmp$ret$4 = new Int32Array([14723168, 13154448, 8366288]);
        this.ql(this.zq(tmp$ret$4[k_0], (far_0 ? 0.5 : 0.85) * glowing), far_0 ? 7.0 : 11.0);
        this.hl_1.rk_1 = Cap_SQUARE_getInstance();
        c.s12(this.uq_1[k_0], 0, this.vq_1[k_0], this.hl_1);
      }
       while (inductionVariable <= 2);
  }
  this.sl(this.lr(197638, 1316894, this.nq_1));
  c.br(-40.0, road, w + 40, h + 40, this.hl_1);
  this.ql(-12828080, 3.0);
  c.dl(-40.0, road, w + 40, road, this.hl_1);
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 14)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var x_2 = i_0 * 90.0 * w / 1300;
      this.ql(this.zq(6975616, 0.4), 4.0);
      c.dl(x_2, road + 88, x_2 + 36, road + 88, this.hl_1);
    }
     while (inductionVariable_0 <= 14);
  // Inline function 'kotlin.math.roundToInt' call
  var this_0 = this.tq_1[hr] * 14;
  var cars = roundToInt(this_0);
  var inductionVariable_1 = 0;
  if (inductionVariable_1 < cars)
    do {
      var i_1 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      var d = this.jl_1.n(i_1 + 60 | 0);
      var right = (i_1 % 2 | 0) === 0;
      var v = 90 + 90 * d.gr_1;
      var run = w + 300;
      var q_0 = (d.er_1 * run + t * v) % run - 150;
      var x_3 = right ? q_0 : w - q_0;
      var y_0 = road + (right ? 128.0 : 58.0);
      var dir = right ? 1 : -1;
      // Inline function 'kotlin.intArrayOf' call
      var tmp$ret$6 = new Int32Array([3424346, 5911608, 3820094, 5130834]);
      this.sl(this.lr(tmp$ret$6[i_1 % 4 | 0], 10133674, this.nq_1 * 0.3));
      c.jr(x_3 - 36, y_0 - 16, x_3 + 36, y_0 + 6, 8.0, 8.0, this.hl_1);
      this.rl(c, DayScenes$skyline$lambda_0(x_3, y_0));
      this.sl(-16448248);
      c.gl(x_3 - 20, y_0 + 7, 7.0, this.hl_1);
      c.gl(x_3 + 20, y_0 + 7, 7.0, this.hl_1);
      if (this.nq_1 < 0.7) {
        this.sl(-1);
        this.hl_1.pk_1 = this.z10(x_3 + imul_0(dir, 36), 0.0, x_3 + imul_0(dir, 170), 0.0, this.zq(16770736, 0.32), this.zq(16770736, 0.0), TileMode_CLAMP_getInstance());
        this.rl(c, DayScenes$skyline$lambda_1(x_3, dir, y_0));
        this.hl_1.pk_1 = null;
        this.cr(c, x_3 - imul_0(dir, 36), y_0 - 6, 18.0, 16726576, 0.8);
      }
    }
     while (inductionVariable_1 < cars);
};
protoOf(DayScenes).nx = function (scene, act, x, y, w, h, t) {
  switch (scene) {
    case 16:
    case 17:
      if (act === 1)
        this.iq_1 = coerceIn(this.iq_1 + (x - this.kq_1) / w * 14.0, -12.0, 12.0);
      this.kq_1 = x;
      this.jq_1 = !(act === 2);
      this.lq_1 = 0.0;
      break;
    default:
      protoOf(PlayScenes).nx.call(this, scene, act, x, y, w, h, t);
      break;
  }
};
function Look(amount, size, speed, bright, color, where, indoors, land) {
  amount = amount === VOID ? 1.0 : amount;
  size = size === VOID ? 1.0 : size;
  speed = speed === VOID ? 1.0 : speed;
  bright = bright === VOID ? 1.0 : bright;
  color = color === VOID ? 0 : color;
  where = where === VOID ? 0 : where;
  indoors = indoors === VOID ? false : indoors;
  land = land === VOID ? 0 : land;
  this.t12_1 = amount;
  this.u12_1 = size;
  this.v12_1 = speed;
  this.w12_1 = bright;
  this.x12_1 = color;
  this.y12_1 = where;
  this.z12_1 = indoors;
  this.a13_1 = land;
}
function many($this, n, max) {
  // Inline function 'kotlin.math.roundToInt' call
  var this_0 = n * $this.zy_1.t12_1;
  var tmp$ret$0 = roundToInt(this_0);
  return coerceIn_1(tmp$ret$0, 1, max);
}
function sky($this, c, kind, w, h, t, wind, front) {
  if (!front) {
    switch (kind) {
      case 1:
        $this.mz(c, w, h, t, wind, 2);
        break;
      case 2:
        $this.mz(c, w, h, t, wind, 4);
        break;
      case 3:
        $this.kz(c, w, h, t);
        break;
      case 4:
      case 5:
        $this.mz(c, w, h, t, wind, 3);
        break;
      case 6:
        $this.nz(c, w, h, t);
        $this.mz(c, w, h, t, wind, 4);
        break;
    }
  } else {
    if (kind === 4 || kind === 6) {
      $this.iz(c, w, h, t, wind);
    }
    if (kind === 5) {
      $this.jz(c, w, h, t, wind);
    }
    if (wind > 28.0 && kind < 3) {
      $this.oz(c, w, h, t, wind, $this.bz_1, 12);
    }
  }
}
function seaside($this, c, w, h, t, wind) {
  var base = h - 190.0;
  $this.q10(c, w, h, base - 40.0, t * (0.7 + wind / 40.0), 0.3, 0);
  c.wl();
  var tmp = w * 0.62;
  // Inline function 'kotlin.math.sin' call
  var x = t * 0.08;
  var tmp_0 = tmp + Math.sin(x) * w * 0.14;
  var tmp_1 = base - 6.0;
  // Inline function 'kotlin.math.sin' call
  var x_0 = t * 0.9;
  var tmp$ret$1 = Math.sin(x_0);
  c.xl(tmp_0, tmp_1 + tmp$ret$1 * 10.0);
  // Inline function 'kotlin.math.sin' call
  var x_1 = t * 0.8;
  var tmp$ret$2 = Math.sin(x_1);
  c.zl(tmp$ret$2 * (2.0 + wind * 0.12));
  $this.sl(-6646878);
  $this.rl(c, LiveScenes$seaside$lambda);
  $this.sl(-8496542);
  $this.rl(c, LiveScenes$seaside$lambda_0);
  $this.ql(-10660252, 5.0);
  c.dl(0.0, -216.0, 0.0, -20.0, $this.hl_1);
  $this.sl(-11915208);
  $this.rl(c, LiveScenes$seaside$lambda_1);
  $this.cr(c, 78.0, -34.0, 46.0, 16763279, 0.6);
  c.bm();
  $this.q10(c, w, h, base + 40.0, t * (0.7 + wind / 40.0), 0.5, 1);
  $this.q10(c, w, h, base + 110.0, t * (0.7 + wind / 40.0), 0.75, 2);
}
function Twig(x, y, x2, y2, d) {
  this.b13_1 = x;
  this.c13_1 = y;
  this.d13_1 = x2;
  this.e13_1 = y2;
  this.f13_1 = d;
}
function LiveScenes$fog$lambda($x, $half, $y) {
  return function ($this$shape) {
    $this$shape.in($x - $half, $y);
    $this$shape.jn($x - $half * 0.4, $y - 14, $x + $half * 0.3, $y + 14, $x + $half, $y);
    return Unit_instance;
  };
}
function LiveScenes$leaves$lambda($s) {
  return function ($this$shape) {
    $this$shape.in(-$s, 0.0);
    $this$shape.kn(0.0, -$s * 0.8, $s, 0.0);
    $this$shape.kn(0.0, $s * 0.8, -$s, 0.0);
    return Unit_instance;
  };
}
function LiveScenes$birds$lambda($x, $size, $y, $f) {
  return function ($this$shape) {
    $this$shape.in($x - $size, $y - $f);
    $this$shape.kn($x - $size * 0.4, $y - $size * 0.35 - $f / 2, $x, $y);
    $this$shape.kn($x + $size * 0.4, $y - $size * 0.35 - $f / 2, $x + $size, $y - $f);
    return Unit_instance;
  };
}
function LiveScenes$seaside$lambda($this$shape) {
  $this$shape.in(6.0, -210.0);
  $this$shape.kn(96.0, -110.0, 84.0, -34.0);
  $this$shape.nn(6.0, -34.0);
  $this$shape.ln();
  return Unit_instance;
}
function LiveScenes$seaside$lambda_0($this$shape) {
  $this$shape.in(-6.0, -190.0);
  $this$shape.kn(-66.0, -110.0, -60.0, -34.0);
  $this$shape.nn(-6.0, -34.0);
  $this$shape.ln();
  return Unit_instance;
}
function LiveScenes$seaside$lambda_1($this$shape) {
  $this$shape.in(-92.0, -24.0);
  $this$shape.nn(104.0, -24.0);
  $this$shape.kn(80.0, 30.0, 44.0, 34.0);
  $this$shape.nn(-50.0, 34.0);
  $this$shape.kn(-84.0, 20.0, -92.0, -24.0);
  $this$shape.ln();
  return Unit_instance;
}
function LiveScenes$windmill$lambda($x, $hub, $y) {
  return function ($this$shape) {
    $this$shape.in($x - 26, $hub);
    $this$shape.nn($x + 26, $hub);
    $this$shape.nn($x + 48, $y + 20);
    $this$shape.nn($x - 48, $y + 20);
    $this$shape.ln();
    return Unit_instance;
  };
}
function LiveScenes$windmill$lambda_0($x, $hub) {
  return function ($this$shape) {
    $this$shape.in($x - 34, $hub + 2);
    $this$shape.kn($x, $hub - 56, $x + 34, $hub + 2);
    $this$shape.ln();
    return Unit_instance;
  };
}
function LiveScenes$cottage$lambda($x, $y) {
  return function ($this$shape) {
    $this$shape.in($x - 98, $y - 74);
    $this$shape.nn($x - 50, $y - 142);
    $this$shape.nn($x + 50, $y - 142);
    $this$shape.nn($x + 98, $y - 74);
    $this$shape.ln();
    return Unit_instance;
  };
}
function LiveScenes$grass$lambda($x, $gy, $b, $len) {
  return function ($this$shape) {
    $this$shape.in($x, $gy);
    $this$shape.kn($x + $b * 0.3, $gy - $len * 0.6, $x + $b, $gy - $len);
    return Unit_instance;
  };
}
function tree$grow($l, r, x, y, an, len, d) {
  // Inline function 'kotlin.math.sin' call
  var x2 = x + Math.sin(an) * len;
  // Inline function 'kotlin.math.cos' call
  var y2 = y - Math.cos(an) * len;
  $l.e(new Twig(x, y, x2, y2, d));
  if (d === 7)
    return Unit_instance;
  var sp = 0.3 + r.l12() * 0.26;
  tree$grow($l, r, x2, y2, an - sp + (r.l12() - 0.5) * 0.2, len * (0.74 + r.l12() * 0.1), d + 1 | 0);
  tree$grow($l, r, x2, y2, an + sp + (r.l12() - 0.5) * 0.2, len * (0.74 + r.l12() * 0.1), d + 1 | 0);
}
function LiveScenes$pumpkin$lambda($x, $k, $s, $y) {
  return function ($this$shape) {
    $this$shape.in($x + imul_0($k, 12) * $s, $y - 38 * $s);
    $this$shape.nn($x + imul_0($k, 36) * $s, $y - 38 * $s);
    $this$shape.nn($x + imul_0($k, 24) * $s, $y - 56 * $s);
    $this$shape.ln();
    return Unit_instance;
  };
}
function LiveScenes$pumpkin$lambda_0($x, $s, $y) {
  return function ($this$shape) {
    $this$shape.in($x - 38 * $s, $y - 28 * $s);
    $this$shape.kn($x, $y - 14 * $s, $x + 38 * $s, $y - 28 * $s);
    $this$shape.kn($x, $y + 8 * $s, $x - 38 * $s, $y - 28 * $s);
    return Unit_instance;
  };
}
function LiveScenes$bats$lambda($x, $y, $s, $f) {
  return function ($this$shape) {
    $this$shape.in($x, $y + 9 * $s);
    $this$shape.kn($x - 14 * $s, $y - 2, $x - 24 * $s, $y + 7 * $s - $f * 0.3);
    $this$shape.nn($x - 42 * $s, $y - $f);
    $this$shape.kn($x - 22 * $s, $y - 15 * $s - $f * 0.4, $x - 6 * $s, $y - 6 * $s);
    $this$shape.nn($x - 4 * $s, $y - 13 * $s);
    $this$shape.nn($x + 4 * $s, $y - 13 * $s);
    $this$shape.nn($x + 6 * $s, $y - 6 * $s);
    $this$shape.kn($x + 22 * $s, $y - 15 * $s - $f * 0.4, $x + 42 * $s, $y - $f);
    $this$shape.nn($x + 24 * $s, $y + 7 * $s - $f * 0.3);
    $this$shape.kn($x + 14 * $s, $y - 2, $x, $y + 9 * $s);
    return Unit_instance;
  };
}
function LiveScenes() {
  BaseScenes.call(this);
  this.xy_1 = null;
  this.yy_1 = 1;
  this.zy_1 = new Look();
  this.az_1 = -1.0;
  var tmp = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp.bz_1 = new Int32Array([11887147, 11043887, 9386536, 8018482]);
  var tmp_0 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_0.cz_1 = new Int32Array([13208486, 11562894, 13673911]);
  var tmp_1 = this;
  // Inline function 'kotlin.also' call
  var this_0 = ArrayList_init_$Create$();
  var r = new Random_1(new Long(11, 0));
  tree$grow(this_0, r, 0.0, 0.0, -0.09, 150.0, 0);
  tmp_1.dz_1 = this_0;
  var tmp_2 = this;
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = this.dz_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    if (element.f13_1 >= 5) {
      destination.e(element);
    }
  }
  tmp_2.ez_1 = destination;
  this.fz_1 = new Float32Array(imul_0(this.ez_1.j(), 2) + 4 | 0);
}
protoOf(LiveScenes).gz = function (c, which, scene, w, h, t0, front) {
  var wx = this.xy_1;
  if (which === 0 || (which === 1 && (scene === 4 || wx == null)))
    return Unit_instance;
  if (which === 1 && !this.zy_1.z12_1 && !Scenes_getInstance().oc_1.n(scene).l13_1 && !(scene === 6))
    return Unit_instance;
  var t = t0 * this.zy_1.v12_1;
  // Inline function 'com.cak3d.nightglow.LiveScenes.styled' call
  var l = this.kl_1;
  var th = this.ll_1;
  this.kl_1 = l * this.zy_1.w12_1;
  if (!(this.zy_1.x12_1 === 0))
    this.ll_1 = this.zy_1.x12_1;
  this.az_1 = this.zy_1.y12_1 === 1 ? 0.0 : -1.0;
  switch (which) {
    case 1:
      sky(this, c, ensureNotNull(wx).m13_1, w, h, t, wx.p13_1, front);
      break;
    case 2:
      if (front) {
        this.iz(c, w, h, t, 14.0);
      }

      break;
    case 3:
      if (front) {
        this.jz(c, w, h, t, 8.0);
      }

      break;
    case 4:
      sky(this, c, 6, w, h, t, 30.0, front);
      break;
    case 5:
      if (!front) {
        this.kz(c, w, h, t);
      }

      break;
    case 6:
      if (front) {
        this.oz(c, w, h, t, 30.0, this.bz_1, 26);
      }

      break;
    case 7:
      if (front) {
        this.pz(c, w, h, t, 26);
      }

      break;
    case 8:
      if (!front) {
        this.mz(c, w, h, t, 12.0, 3);
      }

      break;
  }
  this.kl_1 = l;
  this.ll_1 = th;
  this.az_1 = -1.0;
};
protoOf(LiveScenes).hz = function (h) {
  return this.az_1 >= 0.0 ? this.az_1 : this.nl_1 >= 0.0 ? h * this.nl_1 : h > 1700 ? h * 0.47 : h * 0.4;
};
protoOf(LiveScenes).iz = function (c, w, h, t, wind) {
  var slant = coerceIn(wind / 40.0, 0.0, 1.0) * 0.45;
  var top = this.hz(h);
  var span = h - top;
  var inductionVariable = 0;
  var last = many(this, 75, this.jl_1.j());
  if (inductionVariable < last)
    $l$loop: do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var d = this.jl_1.n(i);
      var k = (d.fr_1 + t * (0.75 + 0.6 * d.gr_1)) % 1.0;
      var y = top + k * span;
      var len = (26.0 + 34.0 * d.gr_1) * this.zy_1.u12_1;
      var x = (d.er_1 * (w + 300) + k * span * slant) % (w + 300) - 150;
      if (this.ol_1.ox(x, y))
        continue $l$loop;
      this.ql(this.zq(8825286, 0.22 + 0.4 * d.gr_1), (1.6 + 1.6 * d.gr_1) * this.zy_1.u12_1);
      c.dl(x, y, x + len * slant, y + len, this.hl_1);
      if (k > 0.93) {
        var q = (k - 0.93) / 0.07;
        this.ql(this.zq(8825286, 0.4 * (1 - q)), 1.6);
        var r = 5 + 18 * q;
        c.tl(x - r, h - 40 - d.gr_1 * 130 - r * 0.3, x + r, h - 40 - d.gr_1 * 130 + r * 0.3, this.hl_1);
      }
    }
     while (inductionVariable < last);
};
protoOf(LiveScenes).jz = function (c, w, h, t, wind) {
  var inductionVariable = 0;
  var last = many(this, 70, this.jl_1.j());
  if (inductionVariable < last)
    $l$loop: do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var d = this.jl_1.n(i);
      var z = 0.3 + 0.7 * d.gr_1;
      var y = (d.fr_1 * h + t * (34.0 + 60.0 * z)) % h;
      var tmp = d.er_1 * w;
      // Inline function 'kotlin.math.sin' call
      var x = t * 0.6 * z + d.hr_1;
      var x_0 = (tmp + Math.sin(x) * 34.0 + t * wind * 1.6 * z) % w;
      if (this.ol_1.ox(x_0, y))
        continue $l$loop;
      this.sl(this.zq(12899042, 0.22 + 0.45 * z));
      c.gl(x_0, y, (1.4 + 3.6 * z * z) * this.zy_1.u12_1, this.hl_1);
    }
     while (inductionVariable < last);
};
protoOf(LiveScenes).kz = function (c, w, h, t) {
  var top = this.hz(h);
  var inductionVariable = 0;
  var last = many(this, 6, 9);
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = top + (h - top) * (0.1 + i * 0.17);
      // Inline function 'kotlin.math.sin' call
      var x = t * 0.13 + imul_0(i, 2);
      var y = tmp + Math.sin(x) * 26.0;
      var tmp_0 = w / 2;
      // Inline function 'kotlin.math.sin' call
      var x_0 = t * (0.05 + 0.013 * i) + i * 1.9;
      var x_1 = tmp_0 + Math.sin(x_0) * w * 0.45;
      c.wl();
      c.xl(x_1, y);
      c.yl(1.0, 0.11);
      this.cr(c, 0.0, 0.0, w * 0.62, 9675699, 0.24);
      c.bm();
      this.ql(this.zq(9675699, 0.2), 2.5);
      var half = w * (0.18 + 0.05 * (i % 3 | 0));
      this.rl(c, LiveScenes$fog$lambda(x_1, half, y));
    }
     while (inductionVariable < last);
};
protoOf(LiveScenes).lz = function (c, x, y, s, bright) {
  this.il_1.ex();
  this.il_1.in(x - 105 * s, y + 30 * s);
  this.il_1.jn(x - 165 * s, y + 26 * s, x - 150 * s, y - 34 * s, x - 92 * s, y - 24 * s);
  this.il_1.jn(x - 82 * s, y - 86 * s, x - 6 * s, y - 96 * s, x + 18 * s, y - 48 * s);
  this.il_1.jn(x + 58 * s, y - 80 * s, x + 108 * s, y - 48 * s, x + 96 * s, y - 14 * s);
  this.il_1.jn(x + 150 * s, y - 16 * s, x + 150 * s, y + 30 * s, x + 105 * s, y + 30 * s);
  this.il_1.ln();
  this.sl(-16381940);
  c.fx(this.il_1, this.hl_1);
  this.ql(this.zq(9675704, bright), 3.0);
  c.fx(this.il_1, this.hl_1);
};
protoOf(LiveScenes).mz = function (c, w, h, t, wind, n0) {
  var top = this.hz(h);
  var n = many(this, n0, 7);
  var inductionVariable = 0;
  if (inductionVariable < n)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var s = (0.75 + 0.3 * (imul_0(i, 7) % 4 | 0)) * this.zy_1.u12_1;
      var run = w + 420.0 * s;
      var x = (i * run / n + i * 90.0 + t * (3.0 + wind * 0.5) * (0.6 + 0.15 * i)) % run - 210.0 * s;
      this.lz(c, x, top + 40.0 + (i % 3 | 0) * 78.0, s, 0.34 + 0.1 * (i % 3 | 0));
    }
     while (inductionVariable < n);
};
protoOf(LiveScenes).nz = function (c, w, h, t) {
  // Inline function 'kotlin.math.floor' call
  var x = t / 6.5;
  var n = Math.floor(x);
  var k = t / 6.5 - n;
  if (k > 0.09)
    return Unit_instance;
  // Inline function 'kotlin.Long.times' call
  var this_0 = numberToLong(n);
  // Inline function 'kotlin.Long.plus' call
  var this_1 = multiply(this_0, fromInt(31));
  var tmp$ret$2 = add(this_1, fromInt(5));
  var r = new Random_1(tmp$ret$2);
  var flick = (1 - k / 0.09) * ((numberToInt(k * 100) % 3 | 0) === 1 ? 0.4 : 1.0);
  var x_0 = w * (0.2 + 0.6 * r.l12());
  var y = this.hz(h) + 60.0;
  this.cr(c, x_0, y, 330.0, 9346016, 0.32 * flick);
  this.il_1.ex();
  this.il_1.in(x_0, y);
  while (y < h * 0.8) {
    x_0 = x_0 + (r.l12() - 0.5) * 110.0;
    y = y + (34.0 + r.l12() * 46.0);
    this.il_1.nn(x_0, y);
  }
  this.ql(this.zq(12174066, 0.9 * flick), 4.5);
  c.fx(this.il_1, this.hl_1);
};
protoOf(LiveScenes).oz = function (c, w, h, t, wind, cols, n) {
  var inductionVariable = 0;
  var last = many(this, n, 60);
  if (inductionVariable < last)
    $l$loop: do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var d = this.jl_1.n(i + 20 | 0);
      var tmp = d.fr_1 * h + t * (24.0 + 26.0 * d.gr_1);
      // Inline function 'kotlin.math.sin' call
      var x = t * 1.1 + d.hr_1;
      var y = (tmp + Math.sin(x) * 26.0) % h;
      var tmp_0 = d.er_1 * w + t * (6.0 + wind * 2.4) * (0.5 + d.gr_1);
      // Inline function 'kotlin.math.sin' call
      var x_0 = t * 0.9 + d.hr_1;
      var x_1 = (tmp_0 + Math.sin(x_0) * 44.0) % (w + 60) - 30;
      if (y < 0 || this.ol_1.ox(x_1, y))
        continue $l$loop;
      c.wl();
      c.xl(x_1, y);
      c.zl((t * 55.0 * (0.5 + d.gr_1) + d.hr_1 * 57.0) % 360.0);
      // Inline function 'kotlin.math.sin' call
      var x_2 = t * 1.4 + d.hr_1;
      // Inline function 'kotlin.math.abs' call
      var x_3 = Math.sin(x_2);
      var tmp$ret$3 = Math.abs(x_3);
      c.yl(1.0, 0.35 + 0.65 * tmp$ret$3);
      this.sl(this.zq(cols[i % cols.length | 0], 0.5 + 0.4 * d.gr_1));
      var s = (7.0 + 9.0 * d.gr_1) * this.zy_1.u12_1;
      this.rl(c, LiveScenes$leaves$lambda(s));
      c.bm();
    }
     while (inductionVariable < last);
};
protoOf(LiveScenes).pz = function (c, w, h, t, n) {
  var top = this.hz(h);
  var inductionVariable = 0;
  var last = many(this, n, 60);
  if (inductionVariable < last)
    $l$loop: do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var d = this.jl_1.n(i + 50 | 0);
      // Inline function 'kotlin.math.sin' call
      var x = t * (0.5 + 0.5 * d.gr_1) + d.hr_1;
      // Inline function 'kotlin.math.max' call
      var b = Math.sin(x);
      // Inline function 'kotlin.math.pow' call
      var this_0 = Math.max(0.0, b);
      var on = Math.pow(this_0, 3);
      if (on < 0.05)
        continue $l$loop;
      var tmp = d.er_1 * w;
      // Inline function 'kotlin.math.sin' call
      var x_0 = t * 0.31 + d.hr_1;
      var x_1 = tmp + Math.sin(x_0) * 70.0;
      var tmp_0 = top + d.fr_1 * (h - top - 60);
      // Inline function 'kotlin.math.cos' call
      var x_2 = t * 0.43 + d.hr_1 * 2;
      var y = tmp_0 + Math.cos(x_2) * 45.0;
      this.cr(c, x_1, y, 20.0 + 14.0 * d.gr_1, 12896602, 0.5 * on);
      this.sl(this.zq(14737546, on));
      c.gl(x_1, y, 3.2, this.hl_1);
    }
     while (inductionVariable < last);
};
protoOf(LiveScenes).qz = function (c, w, y0, ev, n, col, size, wedge) {
  this.ql(col, 4.5);
  var inductionVariable = 0;
  if (inductionVariable < n)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var row = (i + 1 | 0) / 2 | 0;
      var side = (i % 2 | 0) === 0 ? 1 : -1;
      var x = -120.0 + (w + 700.0) * ev - (wedge ? row * 58.0 : i * 85.0);
      var tmp = y0 + (wedge ? imul_0(side, row) * 30.0 : (i % 3 | 0) * 32.0);
      // Inline function 'kotlin.math.sin' call
      var x_0 = ev * 12 + i;
      var y = tmp + Math.sin(x_0) * 10.0 - 90.0 * ev;
      // Inline function 'kotlin.math.sin' call
      var x_1 = ev * 48.0 + i * 0.9;
      var f = Math.sin(x_1) * size * 0.5;
      this.rl(c, LiveScenes$birds$lambda(x, size, y, f));
    }
     while (inductionVariable < n);
};
protoOf(LiveScenes).rz = function (c, w, h, ev) {
  var k = (ev - 0.2) / 0.3;
  if (!(0.0 <= k ? k <= 1.0 : false))
    return Unit_instance;
  var x = w * 0.15 + w * 0.8 * k;
  var y = this.hz(h) - 30.0 + 190.0 * k;
  // Inline function 'kotlin.math.sin' call
  var x_0 = k * 3.141592653589793;
  var f = Math.sin(x_0);
  this.ql(-1, 4.0);
  this.hl_1.pk_1 = this.z10(x, y, x - 200, y - 48, this.zq(13229291, f), this.zq(13229291, 0.0), TileMode_CLAMP_getInstance());
  c.dl(x, y, x - 200, y - 48, this.hl_1);
  this.hl_1.pk_1 = null;
};
protoOf(LiveScenes).sz = function (c, w, h, t, ev) {
  var wx = this.xy_1;
  var tmp1_elvis_lhs = wx == null ? null : wx.m13_1;
  var kind = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  var tmp3_elvis_lhs = wx == null ? null : wx.p13_1;
  var wind = tmp3_elvis_lhs == null ? 8.0 : tmp3_elvis_lhs;
  var tmp5_elvis_lhs = wx == null ? null : wx.q13_1;
  var day = tmp5_elvis_lhs == null ? false : tmp5_elvis_lhs;
  var open = kind <= 1;
  var sx = w * 0.27;
  var sy = this.hz(h) + 95.0;
  if (!day && open) {
    this.o10(c, w, h, t, 60, 0.75);
  }
  if (!(kind === 3)) {
    var dim = open ? 1.0 : 0.4;
    if (day) {
      this.cr(c, sx, sy, 230.0, 13666876, 0.3 * dim);
      this.ql(this.zq(14262352, 0.8 * dim), 4.0);
      var inductionVariable = 0;
      if (inductionVariable < 12)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var an = i * 6.2831855 / 12 + t * 0.06;
          // Inline function 'kotlin.math.sin' call
          var x = t * 0.9 + i;
          var r = 92.0 + 7.0 * Math.sin(x);
          // Inline function 'kotlin.math.cos' call
          var tmp = sx + Math.cos(an) * r;
          // Inline function 'kotlin.math.sin' call
          var tmp_0 = sy + Math.sin(an) * r;
          // Inline function 'kotlin.math.cos' call
          var tmp_1 = sx + Math.cos(an) * (r + 26);
          // Inline function 'kotlin.math.sin' call
          var tmp$ret$4 = Math.sin(an);
          c.dl(tmp, tmp_0, tmp_1, sy + tmp$ret$4 * (r + 26), this.hl_1);
        }
         while (inductionVariable < 12);
      this.sl(-1);
      this.hl_1.pk_1 = this.ar(sx, sy, 70.0, this.zq(8014362, dim), this.zq(13208124, dim), TileMode_CLAMP_getInstance());
      c.gl(sx, sy, 68.0, this.hl_1);
      this.hl_1.pk_1 = null;
    } else {
      this.tz(c, sx, sy, 66.0, dim);
    }
  }
  if (kind === 6) {
    this.nz(c, w, h, t);
  }
  switch (kind) {
    case 1:
      this.mz(c, w, h, t, wind, 2);
      break;
    case 2:
    case 6:
      this.mz(c, w, h, t, wind, 4);
      break;
    case 4:
    case 5:
      this.mz(c, w, h, t, wind, 3);
      break;
  }
  if (ev >= 0.0 && open) {
    if (day) {
      this.qz(c, w, sy + 170.0, ev, 5, -6645856, 26.0, false);
    } else {
      this.rz(c, w, h, ev);
    }
  }
  var snowy = kind === 5;
  switch (this.zy_1.a13_1) {
    case 0:
      var ground = h - 230.0;
      var rim = snowy ? 0.8 : 0.4;
      this.t10(c, w, h, ground - 60.0, 48.0, 0.0049, 0.6, -16777216, rim * 0.5);
      var tmp_2 = w * 0.74;
      var tmp_3 = ground - 60.0;
      // Inline function 'kotlin.math.sin' call

      var x_0 = w * 0.74 * 0.0049 + 0.6;
      var tmp$ret$5 = Math.sin(x_0);
      this.uz(c, tmp_2, tmp_3 + tmp$ret$5 * 48.0 + 12.0, t, wind);
      this.t10(c, w, h, ground + 25.0, 34.0, 0.0061, 2.6, -16777216, rim);
      var tmp_4 = w * 0.24;
      var tmp_5 = ground + 25.0;
      // Inline function 'kotlin.math.sin' call

      var x_1 = w * 0.24 * 0.0061 + 2.6;
      var tmp$ret$6 = Math.sin(x_1);
      this.vz(c, tmp_4, tmp_5 + tmp$ret$6 * 34.0 + 14.0, t, !day || !open, snowy);
      this.wz(c, w, ground + 25.0, t, wind, snowy);
      break;
    case 1:
      seaside(this, c, w, h, t, wind);
      break;
    case 2:
      this.yx(c, w, h, t);
      break;
  }
  var k = t * this.zy_1.v12_1;
  // Inline function 'com.cak3d.nightglow.LiveScenes.styled' call
  var l = this.kl_1;
  var th = this.ll_1;
  this.kl_1 = l * this.zy_1.w12_1;
  if (!(this.zy_1.x12_1 === 0))
    this.ll_1 = this.zy_1.x12_1;
  switch (kind) {
    case 4:
    case 6:
      this.iz(c, w, h, k, wind);
      break;
    case 5:
      this.jz(c, w, h, k, wind);
      break;
    case 3:
      this.kz(c, w, h, k);
      break;
  }
  if (wind > 28.0 && !snowy) {
    this.oz(c, w, h, k, wind, this.bz_1, 12);
  }
  this.kl_1 = l;
  this.ll_1 = th;
  this.az_1 = -1.0;
};
protoOf(LiveScenes).yx = function (c, w, h, t) {
};
protoOf(LiveScenes).tz = function (c, x, y, r, dim) {
  var ph = Scenes_getInstance().r13(System_instance.zw());
  // Inline function 'kotlin.math.cos' call
  var x_0 = ph * 6.2831855;
  var lit = 0.5 - 0.5 * Math.cos(x_0);
  this.cr(c, x, y, r * 2.6, 9282756, 0.22 * dim * (0.3 + lit));
  this.ql(this.zq(8226972, 0.3 * dim), 2.0);
  c.gl(x, y, r, this.hl_1);
  var waxing = ph < 0.5;
  // Inline function 'kotlin.math.cos' call
  var x_1 = ph * 6.2831855;
  var k = Math.cos(x_1);
  this.il_1.ex();
  this.il_1.s13(x - r, y - r, x + r, y + r, waxing ? -90.0 : 90.0, 180.0);
  // Inline function 'kotlin.math.abs' call
  var tmp = x - r * Math.abs(k);
  var tmp_0 = y - r;
  // Inline function 'kotlin.math.abs' call
  var tmp$ret$3 = Math.abs(k);
  this.il_1.t13(tmp, tmp_0, x + r * tmp$ret$3, y + r, waxing ? 90.0 : -90.0, k > 0 ? -180.0 : 180.0, false);
  this.il_1.ln();
  this.sl(this.zq(9345194, dim));
  c.fx(this.il_1, this.hl_1);
};
protoOf(LiveScenes).uz = function (c, x, y, t, wind) {
  var hub = y - 250.0;
  this.sl(-15593706);
  this.rl(c, LiveScenes$windmill$lambda(x, hub, y));
  this.ql(-9475976, 3.0);
  c.fx(this.il_1, this.hl_1);
  this.sl(-12899792);
  this.rl(c, LiveScenes$windmill$lambda_0(x, hub));
  this.sl(-4158904);
  c.jr(x - 9, y - 130, x + 9, y - 100, 9.0, 9.0, this.hl_1);
  c.wl();
  c.am(t * (6.0 + wind * 3.2) % 360.0, x, hub);
  var inductionVariable = 0;
  if (inductionVariable <= 3)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      this.ql(-7502445, 4.0);
      c.dl(x, hub, x, hub - 150, this.hl_1);
      this.ql(-10660252, 2.4);
      c.br(x + 3, hub - 146, x + 32, hub - 42, this.hl_1);
      var inductionVariable_0 = 1;
      if (inductionVariable_0 <= 4)
        do {
          var k = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          c.dl(x + 3, hub - 42 - k * 21.0, x + 32, hub - 42 - k * 21.0, this.hl_1);
        }
         while (inductionVariable_0 <= 4);
      c.am(90.0, x, hub);
    }
     while (inductionVariable <= 3);
  c.bm();
  this.sl(-7502445);
  c.gl(x, hub, 8.0, this.hl_1);
};
protoOf(LiveScenes).vz = function (c, x, y, t, lit, snowy) {
  this.sl(-15725552);
  c.br(x - 76, y - 78, x + 76, y + 14, this.hl_1);
  this.ql(-10660252, 3.0);
  c.br(x - 76, y - 78, x + 76, y + 14, this.hl_1);
  this.sl(-14937576);
  this.rl(c, LiveScenes$cottage$lambda(x, y));
  this.ql(snowy ? -5654326 : -8759968, snowy ? 7.0 : 3.5);
  c.fx(this.il_1, this.hl_1);
  var tmp;
  if (lit) {
    // Inline function 'kotlin.math.sin' call
    var x_0 = t * 4.7;
    tmp = 0.85 + 0.1 * Math.sin(x_0);
  } else {
    tmp = 0.18;
  }
  var f = tmp;
  if (lit) {
    this.cr(c, x - 34, y - 38, 90.0, 13141820, 0.3 * f);
  }
  this.sl(this.zq(13141820, f));
  c.br(x - 52, y - 56, x - 16, y - 22, this.hl_1);
  c.br(x + 18, y - 56, x + 54, y - 22, this.hl_1);
};
protoOf(LiveScenes).wz = function (c, w, y, t, wind, snowy) {
  this.ql(snowy ? -10062977 : -12821946, 3.0);
  var lean = coerceIn(wind / 40.0, 0.05, 1.0);
  var inductionVariable = 0;
  if (inductionVariable < 46)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var d = this.jl_1.n(i);
      var x = d.er_1 * w;
      var gy = y + 78.0 + d.fr_1 * 90.0;
      var len = 20.0 + 26.0 * d.gr_1;
      var tmp = lean * 20.0;
      // Inline function 'kotlin.math.sin' call
      var x_0 = t * (1.1 + lean * 2) + x * 0.012;
      var b = tmp + Math.sin(x_0) * (4.0 + 14.0 * lean);
      this.rl(c, LiveScenes$grass$lambda(x, gy, b, len));
    }
     while (inductionVariable < 46);
};
protoOf(LiveScenes).xz = function (x, y, t) {
  // Inline function 'kotlin.math.sin' call
  var x_0 = t * 0.7 + y * 0.004;
  return x + Math.sin(x_0) * (y * y) * 4.0E-5;
};
protoOf(LiveScenes).yz = function (c, w, h, t, ev) {
  var s = this.yy_1;
  var base;
  switch (s) {
    case 5:
      base = 1;
      break;
    case 6:
      base = 4;
      break;
    case 7:
      base = Companion_instance_20.zm().n(2) === 6 ? 3 : 1;
      break;
    default:
      base = s;
      break;
  }
  this.o10(c, w, h, t, 45, 0.7);
  var ground = h - 200.0;
  var sc = h > 1700 ? 1.02 : 0.8;
  var cx = w * 0.5;
  if (s === 6) {
    this.tz(c, w * 0.8, this.hz(h) + 60.0, 58.0, 1.0);
  }
  if (s === 7) {
    this.c10(c, w, h, t);
  }
  this.t10(c, w, h, ground + 12.0, 20.0, 0.0045, 0.9, -16777216, base === 1 ? 0.75 : 0.3);
  c.wl();
  c.xl(cx, ground + 28.0);
  c.yl(sc, sc);
  var _iterator__ex2g4s = this.dz_1.g();
  while (_iterator__ex2g4s.h()) {
    var q = _iterator__ex2g4s.i();
    var tmp = base === 1 ? -11646378 : -11913168;
    // Inline function 'kotlin.math.pow' call
    var n = q.f13_1;
    // Inline function 'kotlin.math.max' call
    var b = 26.0 * Math.pow(0.62, n);
    var tmp$ret$1 = Math.max(2.0, b);
    this.ql(tmp, tmp$ret$1);
    c.dl(this.xz(q.b13_1, q.c13_1, t), q.c13_1, this.xz(q.d13_1, q.e13_1, t), q.e13_1, this.hl_1);
  }
  switch (base) {
    case 2:
      this.zz(c, t, this.cz_1, 13.0, 1.0);
      break;
    case 3:
      // Inline function 'kotlin.intArrayOf' call

      var tmp$ret$2 = new Int32Array([4156229, 3102784, 5798468]);
      this.zz(c, t, tmp$ret$2, 19.0, 1.0);
      break;
    case 4:
      this.zz(c, t, this.bz_1, 15.0, 0.72);
      break;
    default:
      // Inline function 'kotlin.intArrayOf' call

      var tmp$ret$3 = new Int32Array([8886187]);
      this.zz(c, t, tmp$ret$3, 5.0, 0.5);
      break;
  }
  if (s === 5) {
    // Inline function 'kotlin.intArrayOf' call
    var cols = new Int32Array([12601930, 12753480, 4889194, 5537984]);
    var nestedLast = this.ez_1.j() - 1 | 0;
    var inductionVariable = 0;
    var last = getProgressionLastElement(0, nestedLast, 5);
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 5 | 0;
        var q_0 = this.ez_1.n(i);
        // Inline function 'kotlin.math.sin' call
        var x = t * 1.3 + i * 1.7;
        // Inline function 'kotlin.math.max' call
        var b_0 = Math.sin(x);
        var on = 0.3 + 0.7 * Math.max(0.0, b_0);
        var x_0 = this.xz(q_0.d13_1, q_0.e13_1, t);
        this.cr(c, x_0, q_0.e13_1, 24.0, cols[(i / 5 | 0) % 4 | 0], 0.45 * on);
        this.sl(this.zq(cols[(i / 5 | 0) % 4 | 0], on));
        c.gl(x_0, q_0.e13_1, 6.0, this.hl_1);
      }
       while (!(i === last));
  }
  c.bm();
  if (s === 6) {
    this.a10(c, w * 0.24, ground + 40.0, 1.0, t);
    this.a10(c, w * 0.36, ground + 66.0, 0.62, t + 2.0);
  }
  switch (base) {
    case 1:
      this.jz(c, w, h, t, 5.0);
      break;
    case 2:
      this.oz(c, w, h, t, 7.0, this.cz_1, 22);
      break;
    case 3:
      if (!(s === 7)) {
        this.pz(c, w, h, t, 28);
      }

      break;
    case 4:
      this.oz(c, w, h, t, 12.0, this.bz_1, 24);
      break;
  }
  if (ev >= 0.0) {
    var y = this.hz(h) + 60.0;
    switch (s) {
      case 6:
        this.b10(c, w, y, ev);
        break;
      case 2:
        this.qz(c, w, y, ev, 4, -7432282, 24.0, false);
        break;
      case 3:
        this.rz(c, w, h, ev);
        break;
      case 4:
        this.qz(c, w, y, ev, 9, -7699592, 26.0, true);
        break;
      case 1:
      case 5:
        this.qz(c, w, y, ev, 2, -5752264, 20.0, false);
        break;
    }
  }
};
protoOf(LiveScenes).zz = function (c, t, cols, size, share) {
  var inductionVariable = 0;
  var last = cols.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var g = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var n = 0;
      var i = g;
      while (i < this.ez_1.j()) {
        var q = this.ez_1.n(i);
        if ((imul_0(i, 37) % 100 | 0) < share * 100) {
          var _unary__edvuaz = n;
          n = _unary__edvuaz + 1 | 0;
          var tmp = this.xz(q.d13_1, q.e13_1, t);
          // Inline function 'kotlin.math.sin' call
          var x = t * 1.3 + i;
          var tmp$ret$0 = Math.sin(x);
          this.fz_1[_unary__edvuaz] = tmp + tmp$ret$0 * 2.5;
          var _unary__edvuaz_0 = n;
          n = _unary__edvuaz_0 + 1 | 0;
          this.fz_1[_unary__edvuaz_0] = q.e13_1;
        }
        i = i + cols.length | 0;
      }
      this.ql(this.zq(cols[g], 0.82), size * (0.85 + 0.15 * g));
      c.s12(this.fz_1, 0, n, this.hl_1);
    }
     while (inductionVariable <= last);
};
protoOf(LiveScenes).a10 = function (c, x, y, s, t) {
  // Inline function 'kotlin.math.sin' call
  var x_0 = t * 6.1;
  var tmp = 0.7 + 0.2 * Math.sin(x_0);
  // Inline function 'kotlin.math.sin' call
  var x_1 = t * 9.7;
  var f = tmp + 0.1 * Math.sin(x_1);
  this.cr(c, x, y - 34 * s, 120.0 * s, 13661738, 0.35 * f);
  this.sl(-11918320);
  c.tl(x - 60 * s, y - 72 * s, x + 60 * s, y + 4 * s, this.hl_1);
  this.ql(-6663648, 3.2 * s);
  var inductionVariable = 0;
  if (inductionVariable <= 2)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      c.tl(x - (60 - imul_0(k, 22) | 0) * s, y - 72 * s, x + (60 - imul_0(k, 22) | 0) * s, y + 4 * s, this.hl_1);
    }
     while (inductionVariable <= 2);
  this.ql(-12296134, 8.0 * s);
  c.dl(x, y - 72 * s, x + 8 * s, y - 90 * s, this.hl_1);
  this.sl(this.lr(14719548, 3807752, 1 - f));
  // Inline function 'kotlin.intArrayOf' call
  var indexedObject = new Int32Array([-1, 1]);
  var inductionVariable_0 = 0;
  var last = indexedObject.length;
  while (inductionVariable_0 < last) {
    var k_0 = indexedObject[inductionVariable_0];
    inductionVariable_0 = inductionVariable_0 + 1 | 0;
    this.rl(c, LiveScenes$pumpkin$lambda(x, k_0, s, y));
  }
  this.rl(c, LiveScenes$pumpkin$lambda_0(x, s, y));
};
protoOf(LiveScenes).b10 = function (c, w, y0, ev) {
  var inductionVariable = 0;
  if (inductionVariable <= 5)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var d = this.jl_1.n(i);
      var x = -100.0 + (w + 600.0) * ev - i * 75.0;
      var tmp = y0 + d.fr_1 * 150.0;
      // Inline function 'kotlin.math.sin' call
      var x_0 = ev * 26 + d.hr_1;
      var y = tmp + Math.sin(x_0) * 26.0;
      // Inline function 'kotlin.math.sin' call
      var x_1 = ev * 85 + d.hr_1;
      var f = Math.sin(x_1) * 15.0;
      var s = 0.7 + 0.5 * d.gr_1;
      this.sl(-10859922);
      this.rl(c, LiveScenes$bats$lambda(x, y, s, f));
    }
     while (inductionVariable <= 5);
};
protoOf(LiveScenes).c10 = function (c, w, h, t) {
  // Inline function 'kotlin.intArrayOf' call
  var cols = new Int32Array([12737114, 13213778, 6262729, 10513600]);
  var top = this.hz(h);
  var inductionVariable = 0;
  if (inductionVariable <= 2)
    $l$loop: do {
      var b = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tt = t / 3.6 + b / 3.0;
      // Inline function 'kotlin.math.floor' call
      var n = Math.floor(tt);
      var k = tt - n;
      var r = new Random_1(numberToLong(n * 13 + imul_0(b, 101)));
      var x = w * (0.15 + 0.7 * r.l12());
      var y = top + 30.0 + (h - top) * 0.28 * r.l12();
      var col = cols[r.r12(4)];
      if (k < 0.25) {
        var q = k / 0.25;
        this.ql(this.zq(col, 0.5), 3.0);
        var yy = h - 200 + (y - h + 200) * q;
        c.dl(x, yy, x, yy + 40, this.hl_1);
        continue $l$loop;
      }
      var q_0 = (k - 0.25) / 0.75;
      // Inline function 'kotlin.math.pow' call
      var this_0 = 1 - q_0;
      var reach = 175.0 * (1 - Math.pow(this_0, 3));
      // Inline function 'kotlin.math.pow' call
      var this_1 = 1 - q_0;
      var fade = Math.pow(this_1, 1.4);
      var inductionVariable_0 = 0;
      if (inductionVariable_0 < 26)
        do {
          var i = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var an = i * 6.2831855 / 26;
          var m = reach * ((i % 2 | 0) === 0 ? 1.0 : 0.62);
          var fall = 55.0 * q_0 * q_0;
          this.ql(this.zq(col, fade), 3.4);
          // Inline function 'kotlin.math.cos' call
          var tmp = x + Math.cos(an) * m * 0.8;
          // Inline function 'kotlin.math.sin' call
          var tmp_0 = y + Math.sin(an) * m * 0.8 + fall * 0.8;
          // Inline function 'kotlin.math.cos' call
          var tmp_1 = x + Math.cos(an) * m;
          // Inline function 'kotlin.math.sin' call
          var tmp$ret$7 = Math.sin(an);
          c.dl(tmp, tmp_0, tmp_1, y + tmp$ret$7 * m + fall, this.hl_1);
        }
         while (inductionVariable_0 < 26);
    }
     while (inductionVariable <= 2);
};
function cover($this, c, b, w, h, zoom, px, py, k, spin) {
  spin = spin === VOID ? 0 : spin;
  var y0 = $this.nl_1 >= 0 ? 0.0 : $this.bo(h) - 160;
  var hh = h - y0;
  var side = !((spin % 180 | 0) === 0);
  var iw = side ? b.w13_1 : b.v13_1;
  var ih = side ? b.v13_1 : b.w13_1;
  var tmp0 = w / iw;
  // Inline function 'kotlin.math.max' call
  var b_0 = hh / ih;
  var s = Math.max(tmp0, b_0) * zoom;
  var bw = iw * s;
  var bh = ih * s;
  var l = (w - bw) * px;
  var u = y0 + (hh - bh) * py;
  c.wl();
  c.z13(-40.0, y0, w + 40, h + 40);
  c.xl(l + bw / 2, u + bh / 2);
  c.zl(spin);
  c.ir(b, null, new RectF((-b.v13_1 | 0) * s / 2, (-b.w13_1 | 0) * s / 2, b.v13_1 * s / 2, b.w13_1 * s / 2), $this.xq(k));
  c.bm();
  if ($this.nl_1 < 0) {
    $this.sl(-16777216);
    $this.hl_1.pk_1 = LinearGradient_init_$Create$(0.0, y0, 0.0, y0 + 330, -16777216, 0, TileMode_CLAMP_getInstance());
    c.br(-40.0, y0 - 1, w + 40, y0 + 330, $this.hl_1);
    $this.hl_1.pk_1 = null;
  }
}
function photo($this, c, w, h, t) {
  var tmp0_elvis_lhs = $this.e1a_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return $this.wn(c, 'Add a picture in Nightglow', w, h * 0.66);
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var b = tmp;
  // Inline function 'kotlin.math.sin' call
  var x = t * 0.07;
  var tmp_0 = 1.09 + 0.05 * Math.sin(x);
  // Inline function 'kotlin.math.sin' call
  var x_0 = t * 0.05;
  var tmp_1 = 0.5 + 0.45 * Math.sin(x_0);
  // Inline function 'kotlin.math.sin' call
  var x_1 = t * 0.037 + 1;
  var tmp$ret$2 = Math.sin(x_1);
  cover($this, c, b, w, h, tmp_0, tmp_1, 0.5 + 0.45 * tmp$ret$2, $this.nl_1 >= 0 ? 1.15 : 0.72);
  var inductionVariable = 0;
  if (inductionVariable <= 13)
    $l$loop: do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var d = $this.jl_1.n(i);
      var y = ((d.fr_1 * h - t * (8 + 14 * d.gr_1)) % h + h) % h;
      if (y < $this.bo(h) || $this.ol_1.ox(d.er_1 * w, y))
        continue $l$loop;
      var tmp_2 = d.er_1 * w;
      // Inline function 'kotlin.math.sin' call
      var x_2 = t * 0.3 + d.hr_1;
      var tmp_3 = tmp_2 + Math.sin(x_2) * 30;
      var tmp_4 = 12 + 12 * d.gr_1;
      // Inline function 'kotlin.math.sin' call
      var x_3 = t * 0.9 + d.hr_1;
      var tmp$ret$4 = Math.sin(x_3);
      $this.cr(c, tmp_3, y, tmp_4, 16771272, 0.28 * (0.5 + 0.5 * tmp$ret$4));
    }
     while (inductionVariable <= 13);
}
function video($this, c, w, h) {
  var tmp0_safe_receiver = $this.f1a_1;
  var b = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.a1b();
  if (!(b == null)) {
    var tmp = $this.nl_1 >= 0 ? 1.2 : 0.72;
    var tmp1_safe_receiver = $this.f1a_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.z1a_1;
    cover($this, c, b, w, h, 1.0, 0.5, 0.5, tmp, tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs);
  } else {
    $this.wn(c, $this.f1a_1 == null ? 'Add a video in Nightglow' : '', w, h * 0.66);
  }
}
function Companion_12() {
  Companion_instance_12 = this;
  this.b1b_1 = listOf_0(['Surprise me', 'Tracksuit', 'Superhero', 'Astronaut', 'Chicken', 'Rock star', 'Elf', 'Robot', 'Ballerina']);
  this.c1b_1 = listOf_0(['Mix it up', 'Disco', 'Floss', 'Robot', 'Jumping', 'Swaying']);
}
var Companion_instance_12;
function Companion_getInstance_12() {
  if (Companion_instance_12 == null)
    new Companion_12();
  return Companion_instance_12;
}
function headShow($this, c, w, h, t) {
  $this.k1a_1 = $this.k1a_1 + $this.za_1;
  var tmp0 = $this.d1a_1.j();
  // Inline function 'kotlin.math.min' call
  var b = h > 1700 ? 4 : 5;
  // Inline function 'kotlin.math.max' call
  var b_0 = Math.min(tmp0, b);
  var n = Math.max(1, b_0);
  var floor = h - (h > 1700 ? 230 : 110);
  var tmp0_0 = h > 1700 ? 1.45 : 0.86;
  // Inline function 'kotlin.math.min' call
  var b_1 = w / n / 330.0 * (n === 1 ? 0.5 : 1.0) + (n === 1 ? 0.6 : 0.0);
  var s = Math.min(tmp0_0, b_1);
  var inductionVariable = 0;
  if (inductionVariable <= 5)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var x = w * (i + 0.5) / 6;
      // Inline function 'kotlin.math.sin' call
      var x_0 = t * 2.1 + i * 1.3;
      // Inline function 'kotlin.math.max' call
      var b_2 = Math.sin(x_0);
      var on = Math.max(0.0, b_2);
      // Inline function 'kotlin.intArrayOf' call
      var col = (new Int32Array([13130378, 5933768, 13148240, 6994042]))[i % 4 | 0];
      c.wl();
      c.xl(x, floor + 30);
      c.yl(1.0, 0.28);
      $this.cr(c, 0.0, 0.0, 170.0, col, 0.5 * on);
      c.bm();
    }
     while (inductionVariable <= 5);
  $this.ql(-12962748, 4.0);
  c.dl(0.0, floor + 26, w, floor + 26, $this.hl_1);
  $this.m1a_1.e3();
  var inductionVariable_0 = 0;
  if (inductionVariable_0 < n)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var x_1 = w * (i_0 + 0.5) / n;
      $this.m1a_1.e(new PointF(x_1, floor - 300 * s));
      person($this, c, getOrNull($this.d1a_1, i_0), x_1, floor + 14, s, t + i_0 * 0.37, i_0, $this.l1a_1 === i_0 && $this.k1a_1 < 1.4 ? $this.k1a_1 : 9.0);
    }
     while (inductionVariable_0 < n);
  // Inline function 'kotlin.let' call
  var it = numberToInt(t / 7) % n | 0;
  var tmp;
  var tmp_0;
  if ($this.k1a_1 < 3.0) {
    var containsArg = $this.l1a_1;
    tmp_0 = 0 <= containsArg ? containsArg < n : false;
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = $this.l1a_1;
  } else {
    tmp = it;
  }
  var talker = tmp;
  var q = $this.k1a_1 < 3.0 ? $this.k1a_1 : t % 7.0;
  if (q < 4.6) {
    var msg = speech($this, numberToInt(t / 7));
    var x_2 = $this.m1a_1.n(talker).d1b_1;
    var tmp0_1 = $this.bo(h) + 24;
    // Inline function 'kotlin.math.max' call
    var b_3 = floor - 660 * s;
    var y = Math.max(tmp0_1, b_3);
    $this.hl_1.tk_1 = Companion_getInstance_15().tn_1;
    $this.hl_1.vk_1 = 36.0;
    var tmp0_2 = $this.hl_1.zn(msg);
    // Inline function 'kotlin.math.min' call
    var b_4 = w * 0.84;
    var tw = Math.min(tmp0_2, b_4) / 2 + 28;
    var tmp_1 = tw + 16;
    var tmp0_3 = tw + 16;
    // Inline function 'kotlin.math.max' call
    var b_5 = w - tw - 16;
    var tmp$ret$10 = Math.max(tmp0_3, b_5);
    var bx = coerceIn(x_2, tmp_1, tmp$ret$10);
    var tmp0_4 = q * 4;
    // Inline function 'kotlin.math.min' call
    var b_6 = (4.6 - q) * 3;
    // Inline function 'kotlin.math.min' call
    var b_7 = Math.min(tmp0_4, b_6);
    var al = Math.min(1.0, b_7);
    $this.sl($this.zq(11841212, al));
    c.jr(bx - tw, y - 44, bx + tw, y + 22, 32.0, 32.0, $this.hl_1);
    $this.rl(c, SceneSet$headShow$lambda(x_2, y));
    $this.xn(c, msg, bx, y + 2, 36.0, $this.zq(789008, al), w * 0.84, Companion_getInstance_15().tn_1);
  }
}
function speech($this, i) {
  var time = DateFormat_getInstance().bx($this.hj_1).cx(new Date_0());
  var hr = Companion_instance_20.zm().n(11);
  var wx = $this.xy_1;
  var l = arrayListOf(["It's " + time + '!', hr < 5 ? 'Go to sleep!' : hr < 12 ? 'Good morning!' : hr < 18 ? 'Looking good!' : 'Good evening!']);
  // Inline function 'kotlin.text.isNotBlank' call
  var this_0 = $this.g1a_1;
  if (!isBlank(this_0)) {
    l.l2(0, $this.g1a_1);
    l.l2(2, $this.g1a_1);
  }
  if (!(wx == null)) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$1 = wx.n13_1.toLowerCase();
    l.e('' + wx.o13_1 + '\xB0 and ' + tmp$ret$1);
  }
  if ($this.ab_1.mr_1 <= 25 && !$this.ab_1.nr_1) {
    l.e('Feed me! ' + $this.ab_1.mr_1 + '%');
  }
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!$this.bb_1.o()) {
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s = $this.bb_1.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp = sum;
      sum = tmp + element.jc_1 | 0;
    }
    var tmp$ret$4 = sum;
    l.e('' + tmp$ret$4 + ' waiting for you');
  }
  if ($this.yy_1 === 5) {
    l.e('Merry Christmas!');
  }
  if ($this.d1a_1.o()) {
    l.e('Put your face on me!');
  }
  return l.n(i % l.j() | 0);
}
function limb($this, c, x1, y1, x2, y2, bend, col, wd) {
  var mx = (x1 + x2) / 2 - (y2 - y1) * bend;
  var my = (y1 + y2) / 2 + (x2 - x1) * bend;
  $this.ql($this.lr(col, 0, 0.55), wd + 7);
  $this.rl(c, SceneSet$limb$lambda(x1, y1, mx, my, x2, y2));
  $this.ql(col, wd);
  c.fx($this.il_1, $this.hl_1);
}
function person($this, c, hd, x, y, s, t, i, hit) {
  var tmp1_elvis_lhs = hd == null ? null : hd.n1b_1;
  // Inline function 'kotlin.let' call
  var it = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.let' call
  var it_0 = it === 0 ? ((imul_0(i, 3) + Companion_instance_20.zm().n(6) | 0) % 8 | 0) + 1 | 0 : it;
  var tmp;
  var tmp_0;
  var tmp_1;
  if ($this.yy_1 === 5) {
    var tmp1_elvis_lhs_0 = hd == null ? null : hd.n1b_1;
    tmp_1 = (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0) === 0;
  } else {
    tmp_1 = false;
  }
  if (tmp_1) {
    tmp_0 = i === 0;
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = 6;
  } else {
    tmp = it_0;
  }
  var fit = tmp;
  var m = $this.n1a_1 === 0 ? ((numberToInt(t / 9) + i | 0) % 5 | 0) + 1 | 0 : $this.n1a_1;
  var b = t * 6.4;
  // Inline function 'kotlin.math.sin' call
  var sn = Math.sin(b);
  // Inline function 'kotlin.math.sin' call
  var x_0 = b * 2;
  var s2 = Math.sin(x_0);
  var tmp_2;
  if (hit < 1.4) {
    // Inline function 'kotlin.math.sin' call
    var x_1 = hit * 9;
    // Inline function 'kotlin.math.abs' call
    var x_2 = Math.sin(x_1);
    tmp_2 = Math.abs(x_2) * 90 * (1.4 - hit);
  } else {
    tmp_2 = 0.0;
  }
  var jolt = tmp_2;
  // Inline function 'kotlin.intArrayOf' call
  var col = (new Int32Array([4876984, 12073540, 11053236, 13148224, 3814468, 4164172, 7898264, 13138588]))[fit - 1 | 0];
  // Inline function 'kotlin.intArrayOf' call
  var leg = (new Int32Array([3361150, 3033760, 9342620, 13138490, 2763354, 9056304, 5923960, 13148300]))[fit - 1 | 0];
  c.wl();
  c.xl(x, y);
  c.yl(s, s);
  var hx = {_v: 0.0};
  var up = 0.0;
  var tilt = 0.0;
  var la;
  var ra;
  var lf = new PointF(-42.0, 0.0);
  var rf = new PointF(42.0, 0.0);
  switch (m) {
    case 1:
      hx._v = sn * 20;
      // Inline function 'kotlin.math.abs' call

      up = Math.abs(sn) * 10;
      var u = sn > 0;
      ra = u ? new PointF(120.0, -430.0) : new PointF(-34.0, -190.0);
      la = new PointF(-84.0, -200.0);
      tilt = sn * 6;
      if (u)
        rf.d1b_1 = 62.0;
      break;
    case 2:
      hx._v = -sn * 34;
      la = new PointF(-20.0 + sn * 100, -180.0);
      ra = new PointF(20.0 + sn * 100, -180.0);
      tilt = -sn * 5;
      break;
    case 3:
      // Inline function 'kotlin.math.floor' call

      var x_3 = t * 2.2;
      var tmp$ret$11 = Math.floor(x_3);
      var q = numberToInt(tmp$ret$11);
      var r = new Random_1(fromInt(q));
      la = new PointF(-105.0, r.o1b() ? -350.0 : -190.0);
      ra = new PointF(105.0, r.o1b() ? -350.0 : -190.0);
      tilt = (r.r12(3) - 1 | 0) * 9.0;
      hx._v = (r.r12(3) - 1 | 0) * 12.0;
      break;
    case 4:
      // Inline function 'kotlin.math.abs' call

      up = Math.abs(sn) * 90;
      // Inline function 'kotlin.math.abs' call

      var o = Math.abs(sn);
      la = new PointF(-90.0 - 30 * o, -190.0 - 230 * o);
      ra = new PointF(90.0 + 30 * o, -190.0 - 230 * o);
      lf.d1b_1 = -42.0 - 40 * o;
      rf.d1b_1 = 42.0 + 40 * o;
      break;
    default:
      // Inline function 'kotlin.math.sin' call

      var x_4 = b * 0.5;
      hx._v = Math.sin(x_4) * 40;
      // Inline function 'kotlin.math.sin' call

      var x_5 = b * 0.5;
      tilt = Math.sin(x_5) * 9;
      la = new PointF(-96.0 + hx._v * 0.6, -390.0 + s2 * 14);
      ra = new PointF(96.0 + hx._v * 0.6, -390.0 - s2 * 14);
      break;
  }
  up = up + jolt;
  if (m === 4 || jolt > 0) {
    lf.e1b_1 = -up * 0.85;
    rf.e1b_1 = -up * 0.85;
  }
  var tmp_3 = -150.0 - up;
  // Inline function 'kotlin.math.abs' call
  var hip = tmp_3 + Math.abs(s2) * 5;
  var tmp_4 = -292.0 - up;
  // Inline function 'kotlin.math.abs' call
  var sh = tmp_4 + Math.abs(s2) * 5;
  var _receiver__tnumb7 = la;
  _receiver__tnumb7.e1b_1 = _receiver__tnumb7.e1b_1 - jolt;
  var _receiver__tnumb7_0 = ra;
  _receiver__tnumb7_0.e1b_1 = _receiver__tnumb7_0.e1b_1 - jolt;
  c.wl();
  c.xl(0.0, 6.0);
  $this.sl($this.zq(0, 0.6));
  c.tl(-80.0, -8.0, 80.0, 14.0, $this.hl_1);
  c.bm();
  if (fit === 2) {
    $this.sl(-7725526);
    $this.rl(c, SceneSet$person$lambda(hx, sh, sn, hip, s2));
  }
  limb($this, c, hx._v * 0.5 - 24, hip, lf.d1b_1, lf.e1b_1 - 10, 0.1, leg, 32.0);
  limb($this, c, hx._v * 0.5 + 24, hip, rf.d1b_1, rf.e1b_1 - 10, -0.1, leg, 32.0);
  var _iterator__ex2g4s = listOf_0([to(lf, -1), to(rf, 1)]).g();
  while (_iterator__ex2g4s.h()) {
    var f = _iterator__ex2g4s.i();
    $this.sl(fit === 4 ? -3638742 : fit === 6 ? -7706070 : $this.lr(10131108, 0, 0.2));
    c.tl(f.f8_1.d1b_1 - 24 + imul_0(f.g8_1, 12), f.f8_1.e1b_1 - 20, f.f8_1.d1b_1 + 24 + imul_0(f.g8_1, 12), f.f8_1.e1b_1 + 6, $this.hl_1);
  }
  limb($this, c, hx._v - 50, sh + 22, la.d1b_1, la.e1b_1, 0.16, col, 26.0);
  if (!(fit === 5)) {
    limb($this, c, hx._v + 50, sh + 22, ra.d1b_1, ra.e1b_1, -0.16, col, 26.0);
  }
  $this.sl(col | -16777216);
  var torso = SceneSet$person$lambda_0($this, c, hx, sh, hip);
  torso();
  $this.ql($this.lr(col, 0, 0.5), 4.0);
  c.fx($this.il_1, $this.hl_1);
  var cx = hx._v * 0.8;
  var cy = (sh + hip) / 2;
  switch (fit) {
    case 1:
      $this.ql(-4672320, 5.0);
      c.dl(cx, sh, cx, hip + 20, $this.hl_1);
      c.dl(cx - 40, sh + 20, cx - 34, hip, $this.hl_1);
      c.dl(cx + 40, sh + 20, cx + 34, hip, $this.hl_1);
      break;
    case 2:
      $this.sl(-3102656);
      $this.rl(c, SceneSet$person$lambda_1(cx, cy));
      $this.xn(c, 'N', cx, cy + 4, 42.0, -8775134, 99.0, Companion_getInstance_15().tn_1);
      break;
    case 3:
      $this.sl(-13619140);
      c.jr(cx - 32, cy - 30, cx + 32, cy + 22, 8.0, 8.0, $this.hl_1);
      var inductionVariable = 0;
      if (inductionVariable <= 2)
        do {
          var k = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'kotlin.intArrayOf' call
          var tmp$ret$18 = new Int32Array([-3125168, -11489176, -11501360]);
          $this.sl(tmp$ret$18[(k + numberToInt(t * 2) | 0) % 3 | 0]);
          c.gl(cx - 18 + imul_0(k, 18), cy - 8, 6.0, $this.hl_1);
        }
         while (inductionVariable <= 2);
      break;
    case 4:
      $this.ql(-7706080, 4.0);
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 5)
        do {
          var k_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          c.gx(cx - 40 + imul_0(k_0 % 3 | 0, 26), cy - 34 + imul_0(k_0 / 3 | 0, 34), cx - 14 + imul_0(k_0 % 3 | 0, 26), cy - 8 + imul_0(k_0 / 3 | 0, 34), 0.0, 180.0, false, $this.hl_1);
        }
         while (inductionVariable_0 <= 5);
      break;
    case 5:
      limb($this, c, hx._v + 50, sh + 22, cx + 20, cy + 26 + s2 * 12, -0.3, col, 26.0);
      $this.ql(-8765922, 14.0);
      c.dl(cx - 10, cy + 40, cx - 130, cy - 40, $this.hl_1);
      $this.sl(-5754834);
      c.tl(cx - 34, cy + 6, cx + 34, cy + 66, $this.hl_1);
      c.tl(cx + 6, cy + 14, cx + 76, cy + 86, $this.hl_1);
      $this.ql(-3620688, 2.0);
      var inductionVariable_1 = 0;
      if (inductionVariable_1 <= 2)
        do {
          var k_1 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          c.dl(cx + 44, cy + 56 + imul_0(k_1, 4), cx - 126, cy - 38 + imul_0(k_1, 4), $this.hl_1);
        }
         while (inductionVariable_1 <= 2);
      break;
    case 6:
      $this.sl(-15068144);
      c.br(cx - 50, cy + 18, cx + 50, cy + 36, $this.hl_1);
      $this.sl(-3628992);
      c.br(cx - 12, cy + 14, cx + 12, cy + 40, $this.hl_1);
      $this.sl(-4703686);
      $this.rl(c, SceneSet$person$lambda_2(cx, sh));
      break;
    case 7:
      $this.sl(-14801872);
      c.br(cx - 34, cy - 36, cx + 34, cy + 22, $this.hl_1);
      $this.ql(-10829652, 4.0);
      $this.rl(c, SceneSet$person$lambda_3(cx, cy, t));
      break;
    case 8:
      $this.sl(-2580296);
      $this.rl(c, SceneSet$person$lambda_4(cx, hip, s2));
      break;
  }
  var _iterator__ex2g4s_0 = listOf_0([la, fit === 5 ? new PointF(cx + 20, cy + 26 + s2 * 12) : ra]).g();
  while (_iterator__ex2g4s_0.h()) {
    var q_0 = _iterator__ex2g4s_0.i();
    $this.sl(fit === 3 ? -4671292 : fit === 7 ? -7695192 : -4156296);
    c.gl(q_0.d1b_1, q_0.e1b_1, 18.0, $this.hl_1);
  }
  var hw = 98.0;
  var ratio = !(hd == null) ? hd.f1b_1.w13_1 / hd.f1b_1.v13_1 : 1.22;
  var hh = hw * ratio;
  var ny = sh + 6;
  var hy = ny - hh + 10;
  c.wl();
  var tmp_5 = tilt;
  // Inline function 'kotlin.math.sin' call
  var tmp_6 = tmp_5 + Math.sin(b) * 5;
  var tmp_7;
  if (hit < 1.4) {
    // Inline function 'kotlin.math.sin' call
    var x_6 = hit * 26;
    tmp_7 = Math.sin(x_6) * 16 * (1.4 - hit);
  } else {
    tmp_7 = 0.0;
  }
  c.am(tmp_6 + tmp_7, hx._v, ny);
  if (fit === 5) {
    $this.sl(-15068128);
    var inductionVariable_2 = -4;
    if (inductionVariable_2 <= 4)
      do {
        var k_2 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        $this.rl(c, SceneSet$person$lambda_5(hx, k_2, hy, hh));
      }
       while (inductionVariable_2 <= 4);
  }
  face($this, c, hd, hx._v, hy, hw, hh, t, i);
  switch (fit) {
    case 3:
      $this.ql(-4670264, 11.0);
      var tmp_8 = hx._v;
      // Inline function 'kotlin.math.max' call

      var tmp$ret$21 = Math.max(hw, hh);
      c.gl(tmp_8, hy, tmp$ret$21 + 20, $this.hl_1);
      $this.ql($this.zq(14741759, 0.4), 8.0);
      c.gx(hx._v - hw - 6, hy - hh - 6, hx._v + hw + 6, hy + hh + 6, 200.0, 40.0, false, $this.hl_1);
      break;
    case 4:
      $this.sl(-4181960);
      var inductionVariable_3 = -1;
      if (inductionVariable_3 <= 1)
        do {
          var k_3 = inductionVariable_3;
          inductionVariable_3 = inductionVariable_3 + 1 | 0;
          c.gl(hx._v + imul_0(k_3, 26), hy - hh - 6 - imul_0(1 - abs_0(k_3) | 0, 16), 22.0, $this.hl_1);
        }
         while (inductionVariable_3 <= 1);
      break;
    case 6:
      $this.sl(-13665732);
      $this.rl(c, SceneSet$person$lambda_6(hx, hw, hy, hh, sn));
      $this.ql(-3619636, 24.0);
      $this.rl(c, SceneSet$person$lambda_7(hx, hw, hy, hh));
      $this.sl(-3619636);
      c.gl(hx._v + 98 + sn * 14, hy - hh * 1.33, 15.0, $this.hl_1);
      break;
    case 7:
      $this.ql(-7695192, 6.0);
      c.dl(hx._v, hy - hh, hx._v, hy - hh - 46, $this.hl_1);
      $this.cr(c, hx._v, hy - hh - 52, 34.0, 14700624, 0.5 + 0.5 * sn);
      $this.sl(-2076592);
      c.gl(hx._v, hy - hh - 52, 10.0, $this.hl_1);
      break;
    case 8:
      $this.sl(-3100592);
      $this.rl(c, SceneSet$person$lambda_8(hx, hy, hh));
      break;
  }
  c.bm();
  c.bm();
}
function face($this, c, hd, x, y, hw, hh, t, i) {
  // Inline function 'kotlin.let' call
  var it = (t + i * 1.3) % 3.7;
  var tmp;
  if (it < 0.22) {
    // Inline function 'kotlin.math.abs' call
    var x_0 = it - 0.11;
    tmp = 1 - Math.abs(x_0) / 0.11;
  } else {
    tmp = 0.0;
  }
  var shut = tmp;
  var wink = (t + i * 3.0) % 17.0 < 0.7;
  // Inline function 'kotlin.math.floor' call
  var x_1 = t * 0.8 + i;
  // Inline function 'kotlin.math.sin' call
  var x_2 = Math.floor(x_1) * 2.4;
  var glance = Math.sin(x_2);
  // Inline function 'kotlin.math.sin' call
  var x_3 = t * 11 + i;
  var tmp_0 = Math.sin(x_3) * 0.6;
  // Inline function 'kotlin.math.sin' call
  var x_4 = t * 17.3;
  // Inline function 'kotlin.math.max' call
  var b = tmp_0 + Math.sin(x_4) * 0.4;
  var tmp_1 = Math.max(0.0, b);
  var tmp_2;
  // Inline function 'kotlin.math.sin' call
  var x_5 = t * 0.9 + i * 1.7;
  if (Math.sin(x_5) > -0.35) {
    tmp_2 = 1.0;
  } else {
    tmp_2 = 0.0;
  }
  var talk = tmp_1 * tmp_2;
  var l = x - hw;
  var u = y - hh;
  var fw = hw * 2;
  var fh = hh * 2;
  if (hd == null) {
    $this.sl(-4683156);
    c.tl(l, u, l + fw, u + fh, $this.hl_1);
    $this.sl(-11915746);
    c.gx(l, u - 6, l + fw, u + fh * 0.9, 190.0, 160.0, false, $this.hl_1);
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([-1, 1]);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var d = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var ex = x + imul_0(d, 36);
      $this.sl(-2566948);
      var o = 20 * (1 - (wink && d > 0 ? 1.0 : shut));
      c.tl(ex - 19, y - 4 - o, ex + 19, y - 4 + o, $this.hl_1);
      if (o > 5) {
        $this.sl(-15462386);
        c.gl(ex + glance * 8, y - 3, 8.5, $this.hl_1);
      } else {
        $this.ql(-11915746, 5.0);
        c.dl(ex - 18, y - 4, ex + 18, y - 4, $this.hl_1);
      }
    }
    $this.sl(-12972012);
    var o_0 = 7 + 24 * talk;
    c.tl(x - 32, y + 46 - o_0 * 0.3, x + 32, y + 46 + o_0, $this.hl_1);
    return Unit_instance;
  }
  var tmp0 = hd.i1b_1 - hd.g1b_1;
  // Inline function 'kotlin.math.hypot' call
  var y_0 = (hd.j1b_1 - hd.h1b_1) * hh / hw;
  var eyeR = hypot(tmp0, y_0) * 0.3;
  var asp = hw / hh;
  var open = talk * hd.m1b_1 * 0.85 * asp;
  var pt = $this.xq(0.8);
  face$build($this, hd, eyeR, asp, wink, shut, glance, t, open, l, fw, u, fh, false);
  c.p1b(hd.f1b_1, $this.i1a_1, $this.i1a_1, $this.j1a_1, 0, null, 0, pt);
  if (open > 0.004) {
    var mx = l + hd.k1b_1 * fw;
    var my = u + hd.l1b_1 * fh;
    var mw = hd.m1b_1 * fw;
    var drop = open * fh;
    face$build($this, hd, eyeR, asp, wink, shut, glance, t, open, l, fw, u, fh, true);
    c.wl();
    $this.h1a_1.ex();
    $this.h1a_1.in(mx - mw, my);
    $this.h1a_1.kn(mx, my + drop * 2, mx + mw, my);
    $this.h1a_1.nn(l + fw + 4, my + 6);
    $this.h1a_1.nn(l + fw + 4, u + fh + drop + 9);
    $this.h1a_1.nn(l - 4, u + fh + drop + 9);
    $this.h1a_1.nn(l - 4, my + 6);
    $this.h1a_1.ln();
    c.q1b($this.h1a_1);
    c.p1b(hd.f1b_1, $this.i1a_1, $this.i1a_1, $this.j1a_1, 0, null, 0, pt);
    c.bm();
    $this.sl(-14809592);
    $this.rl(c, SceneSet$face$lambda(mx, mw, my, drop));
    c.wl();
    c.q1b($this.il_1);
    $this.sl(-4672338);
    c.jr(mx - mw * 0.7, my - 8, mx + mw * 0.7, my + drop * 0.24, 5.0, 5.0, $this.hl_1);
    $this.sl(-7719872);
    c.tl(mx - mw * 0.5, my + drop * 0.62, mx + mw * 0.5, my + drop * 1.6, $this.hl_1);
    c.bm();
  }
}
function clock12($this) {
  return DateFormat_getInstance().bx($this.hj_1).cx(new Date_0());
}
function day($this, f) {
  return toString_1(DateFormat_getInstance().r1b(f, new Date_0()));
}
function glass($this, c, l, t, r, b, rad, col, al, edge) {
  $this.sl($this.zq(col, al));
  c.jr(l, t, r, b, rad, rad, $this.hl_1);
  $this.ql(edge, 2.6);
  c.jr(l, t, r, b, rad, rad, $this.hl_1);
}
function meter($this, c, x, y, r, k, col, label) {
  $this.ql(-14013384, r * 0.2);
  c.gl(x, y, r, $this.hl_1);
  $this.ql(col, r * 0.2);
  c.gx(x - r, y - r, x + r, y + r, -90.0, 360 * coerceIn(k, 0.0, 1.0), false, $this.hl_1);
  $this.xn(c, label, x, y + r * 0.16, r * 0.46, -3618604, r * 1.5);
}
function Card(x, y, vx, vy, f) {
  this.s1b_1 = x;
  this.t1b_1 = y;
  this.u1b_1 = vx;
  this.v1b_1 = vy;
  this.w1b_1 = f;
}
function picture($this, c, r, t) {
  var b = $this.e1a_1;
  c.wl();
  c.tr(r);
  if (!(b == null)) {
    var tmp0 = r.vr() / b.v13_1;
    // Inline function 'kotlin.math.max' call
    var b_0 = r.yw() / b.w13_1;
    var s = Math.max(tmp0, b_0) * 1.08;
    var bw = b.v13_1 * s;
    var bh = b.w13_1 * s;
    var tmp = r.vr() - bw;
    // Inline function 'kotlin.math.sin' call
    var x = t * 0.09;
    var ox = tmp * (0.5 + 0.4 * Math.sin(x));
    var tmp_0 = r.yw() - bh;
    // Inline function 'kotlin.math.sin' call
    var x_0 = t * 0.07;
    var oy = tmp_0 * (0.16 + 0.06 * Math.sin(x_0));
    c.ir(b, null, new RectF(r.or_1 + ox, r.pr_1 + oy, r.or_1 + ox + bw, r.pr_1 + oy + bh), $this.xq(0.95));
  } else {
    $this.sl(-1);
    var tmp_1 = $this.hl_1;
    var tmp_2 = r.pr_1;
    var tmp_3 = r.rr_1;
    var tmp_4 = $this.lr(1056842, 3831976, $this.nq_1);
    var tmp0_0 = $this.oq_1;
    // Inline function 'kotlin.math.max' call
    var b_1 = $this.nq_1 * 0.4;
    var tmp$ret$3 = Math.max(tmp0_0, b_1);
    tmp_1.pk_1 = $this.z10(0.0, tmp_2, 0.0, tmp_3, tmp_4, $this.lr(4860506, 13142618, tmp$ret$3), TileMode_CLAMP_getInstance());
    c.ur(r, $this.hl_1);
    $this.hl_1.pk_1 = null;
    $this.sl(-2049936);
    c.gl(r.or_1 + r.vr() * 0.7, r.pr_1 + r.yw() * 0.4, r.yw() * 0.11, $this.hl_1);
    $this.sl(-15325126);
    $this.rl(c, SceneSet$picture$lambda(r));
  }
  c.bm();
}
function deskTop($this, h) {
  return $this.nl_1 >= 0 ? 90.0 : $this.bo(h);
}
function windows($this, c, w, h, t) {
  var home = $this.nl_1 >= 0;
  var y0 = deskTop($this, h);
  var bar = home ? 215.0 : 96.0;
  var b = h - bar;
  var inductionVariable = 0;
  if (inductionVariable <= 6)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = -0.9 + i * 0.3;
      // Inline function 'kotlin.math.sin' call
      var x = t * 0.35 + i;
      var an = tmp + 0.04 * Math.sin(x);
      var tmp_0 = w / 2;
      // Inline function 'kotlin.math.sin' call
      var x_0 = tmp_0 + Math.sin(an) * w * 0.16;
      var y = (y0 + b) / 2 + 60;
      // Inline function 'kotlin.math.min' call
      var b_0 = b - y0;
      var r = Math.min(w, b_0) * 0.5;
      c.wl();
      var tmp_1 = an * 57;
      // Inline function 'kotlin.math.sin' call
      var x_1 = t * 0.22 + i * 0.8;
      var tmp$ret$3 = Math.sin(x_1);
      c.am(tmp_1 + 4 * tmp$ret$3, x_0, y);
      $this.sl(-1);
      $this.hl_1.pk_1 = $this.z10(x_0 - r * 0.3, y - r * 0.7, x_0 + r * 0.3, y, $this.zq($this.lr(2781400, 5816560, i / 6.0), 0.62), $this.zq(662600, 0.15), TileMode_CLAMP_getInstance());
      $this.rl(c, SceneSet$windows$lambda(x_0, y, r));
      $this.hl_1.pk_1 = null;
      c.bm();
    }
     while (inductionVariable <= 6);
  var names = listOf_0(['My phone', 'Pictures', 'Music', 'Games', 'Bin']);
  // Inline function 'kotlin.math.min' call
  var b_1 = (b - y0 - 30) / 5.2;
  var gap = Math.min(150.0, b_1);
  if (!home) {
    var iterator = names.g();
    var index = 0;
    while (iterator.h()) {
      var i_0 = index;
      index = index + 1 | 0;
      var n = iterator.i();
      var x_2 = 74.0;
      var y_0 = y0 + 44 + i_0 * gap;
      icon($this, c, i_0, x_2, y_0, gap * 0.25, t);
      $this.xn(c, n, x_2, y_0 + gap * 0.46, 22.0, -4670264, 130.0);
    }
  }
  var lx = home ? w * 0.07 : 160.0;
  var tmp_2 = y0 + (home ? h * 0.16 : 40.0);
  var tmp0 = w - 40;
  // Inline function 'kotlin.math.min' call
  var b_2 = lx + 640;
  var tmp$ret$5 = Math.min(tmp0, b_2);
  var win = new RectF(lx, tmp_2, tmp$ret$5, 0.0);
  var tmp_3 = win;
  var tmp0_0 = b - 60;
  // Inline function 'kotlin.math.min' call
  var b_3 = win.pr_1 + win.vr() * 0.74;
  tmp_3.rr_1 = Math.min(tmp0_0, b_3);
  frame($this, c, win, 'Pictures');
  picture($this, c, new RectF(win.or_1 + 5, win.pr_1 + 50, win.qr_1 - 5, win.rr_1 - 5), t);
  if (h - win.rr_1 > 420) {
    var tmp_4 = w * 0.3;
    var tmp_5 = win.rr_1 + 40;
    var tmp_6 = w * 0.93;
    var tmp0_1 = b - 40;
    // Inline function 'kotlin.math.min' call
    var b_4 = win.rr_1 + 380;
    var tmp$ret$7 = Math.min(tmp0_1, b_4);
    var q = new RectF(tmp_4, tmp_5, tmp_6, tmp$ret$7);
    frame($this, c, q, 'This phone');
    // Inline function 'kotlin.math.min' call
    var b_5 = q.yw() * 0.19;
    var r_0 = Math.min(62.0, b_5);
    var my = (q.pr_1 + 50 + q.rr_1) / 2;
    meter($this, c, q.or_1 + q.vr() * 0.2, my, r_0, $this.ab_1.mr_1 / 100.0, -11884320, '' + $this.ab_1.mr_1 + '%');
    meter($this, c, q.or_1 + q.vr() * 0.5, my, r_0, disk($this), -5211432, 'day');
    meter($this, c, q.or_1 + q.vr() * 0.8, my, r_0, ram($this), -10829686, 'hour');
  }
  if ($this.za_1 > 0) {
    if ($this.o1a_1.o() && t % 14.0 < 0.3) {
      $this.p1a_1.e3();
      $this.o1a_1.e(new Card(w * 0.82, y0 + 40, -(130 + $this.hb_1.l12() * 160), 0.0, $this.hb_1.r12(4)));
    }
    var i_1 = $this.o1a_1.g();
    while (i_1.h()) {
      var k = i_1.i();
      k.v1b_1 = k.v1b_1 + 1100 * $this.za_1;
      k.s1b_1 = k.s1b_1 + k.u1b_1 * $this.za_1;
      k.t1b_1 = k.t1b_1 + k.v1b_1 * $this.za_1;
      if (k.t1b_1 > b - 92) {
        k.t1b_1 = b - 92;
        var tmp_7 = k;
        // Inline function 'kotlin.math.abs' call
        var x_3 = k.v1b_1;
        tmp_7.v1b_1 = -Math.abs(x_3) * 0.8;
      }
      var tmp_8;
      if ($this.p1a_1.j() < 70) {
        var tmp_9;
        if ($this.p1a_1.o()) {
          tmp_9 = true;
        } else {
          var tmp0_2 = last($this.p1a_1).s1b_1 - k.s1b_1;
          // Inline function 'kotlin.math.hypot' call
          var y_1 = last($this.p1a_1).t1b_1 - k.t1b_1;
          tmp_9 = hypot(tmp0_2, y_1) > 24;
        }
        tmp_8 = tmp_9;
      } else {
        tmp_8 = false;
      }
      if (tmp_8) {
        $this.p1a_1.e(new Card(k.s1b_1, k.t1b_1, 0.0, 0.0, k.w1b_1));
      }
      if (k.s1b_1 < -80) {
        i_1.b2();
      }
    }
    var tmp_10;
    var tmp_11;
    if ($this.o1a_1.o()) {
      // Inline function 'kotlin.collections.isNotEmpty' call
      tmp_11 = !$this.p1a_1.o();
    } else {
      tmp_11 = false;
    }
    if (tmp_11) {
      tmp_10 = $this.hb_1.l12() < $this.za_1 * 26;
    } else {
      tmp_10 = false;
    }
    if (tmp_10) {
      $this.p1a_1.d2(0);
    }
  }
  var _iterator__ex2g4s = $this.p1a_1.g();
  while (_iterator__ex2g4s.h()) {
    var k_0 = _iterator__ex2g4s.i();
    card($this, c, k_0.s1b_1, k_0.t1b_1, k_0.w1b_1);
  }
  $this.sl(-15986144);
  c.br(-40.0, b, w + 40, h + 40, $this.hl_1);
  $this.ql(-13747112, 3.0);
  c.dl(-40.0, b, w + 40, b, $this.hl_1);
  var m = b + (home ? 34 : 48);
  var sz = home ? 11.0 : 15.0;
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 3)
    do {
      var i_2 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      $this.sl($this.lr(3836128, 6998256, i_2 / 3.0));
      var x_4 = 34.0 + (i_2 % 2 | 0) * (sz * 1.25);
      var y_2 = m - sz * 1.15 + (i_2 / 2 | 0) * (sz * 1.25);
      c.br(x_4, y_2, x_4 + sz, y_2 + sz, $this.hl_1);
    }
     while (inductionVariable_0 <= 3);
  var tmp0_safe_receiver = $this.xy_1;
  var tmp_12;
  if (tmp0_safe_receiver == null) {
    tmp_12 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_12 = '' + tmp0_safe_receiver.o13_1 + '\xB0  ' + tmp0_safe_receiver.n13_1;
  }
  var tmp1_elvis_lhs = tmp_12;
  $this.xw(c, tmp1_elvis_lhs == null ? 'Start' : tmp1_elvis_lhs, 34.0 + sz * 3.6, m + 9, 26.0, -4669232, 300.0, Companion_getInstance_15().sn_1, Align_LEFT_getInstance());
  $this.xw(c, clock12($this) + '   ' + day($this, 'MMM d'), w - 30, m + 9, 26.0, -3617576, 400.0, Companion_getInstance_15().sn_1, Align_RIGHT_getInstance());
  if (!home) {
    var inductionVariable_1 = 0;
    if (inductionVariable_1 <= 3)
      do {
        var i_3 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var x_5 = w / 2 - 60 + imul_0(i_3, 56);
        icon($this, c, i_3, x_5, m, 17.0, t);
        if (i_3 === 1) {
          $this.ql(-11884320, 4.0);
          c.dl(x_5 - 12, m + 34, x_5 + 12, m + 34, $this.hl_1);
        }
      }
       while (inductionVariable_1 <= 3);
  }
}
function card($this, c, x, y, f) {
  $this.sl(-5724498);
  c.jr(x - 33, y - 46, x + 33, y + 46, 7.0, 7.0, $this.hl_1);
  $this.ql(-13619142, 2.0);
  c.jr(x - 33, y - 46, x + 33, y + 46, 7.0, 7.0, $this.hl_1);
  var col = f < 2 ? -5756364 : -15198178;
  if ((f % 2 | 0) === 0) {
    $this.ww(c, x, y, 13.0, col);
  } else {
    $this.sl(col);
    $this.rl(c, SceneSet$card$lambda(x, y));
  }
  $this.xn(c, 'K', x - 20, y - 24, 20.0, col);
}
function frame($this, c, r, title) {
  glass($this, c, r.or_1, r.pr_1, r.qr_1, r.rr_1, 12.0, 923174, 0.96, -12954504);
  $this.sl(-15260612);
  c.jr(r.or_1 + 2, r.pr_1 + 2, r.qr_1 - 2, r.pr_1 + 48, 11.0, 11.0, $this.hl_1);
  $this.xw(c, title, r.or_1 + 20, r.pr_1 + 34, 26.0, -4668200, 300.0, Companion_getInstance_15().sn_1, Align_LEFT_getInstance());
  $this.ql(-7694160, 3.0);
  var y = r.pr_1 + 25;
  var x = r.qr_1 - 30;
  c.dl(x - 8, y - 8, x + 8, y + 8, $this.hl_1);
  c.dl(x - 8, y + 8, x + 8, y - 8, $this.hl_1);
  c.br(x - 58, y - 8, x - 42, y + 8, $this.hl_1);
  c.dl(x - 108, y + 6, x - 92, y + 6, $this.hl_1);
}
function icon($this, c, i, x, y, s, t) {
  switch (i) {
    case 0:
      $this.ql(-9787176, s * 0.14);
      c.jr(x - s, y - s * 0.8, x + s, y + s * 0.5, 5.0, 5.0, $this.hl_1);
      c.dl(x - s * 0.5, y + s * 0.9, x + s * 0.5, y + s * 0.9, $this.hl_1);
      break;
    case 1:
      $this.sl(-4154808);
      $this.rl(c, SceneSet$icon$lambda(x, s, y));
      $this.sl(-2048920);
      c.br(x - s, y - s * 0.2, x + s, y + s * 0.8, $this.hl_1);
      break;
    case 2:
      $this.sl(-5740344);
      c.gl(x - s * 0.5, y + s * 0.5, s * 0.35, $this.hl_1);
      c.gl(x + s * 0.6, y + s * 0.3, s * 0.35, $this.hl_1);
      $this.ql(-5740344, s * 0.18);
      $this.rl(c, SceneSet$icon$lambda_0(x, s, y));
      break;
    case 3:
      $this.sl(-10835848);
      c.jr(x - s, y - s * 0.5, x + s, y + s * 0.6, s * 0.5, s * 0.5, $this.hl_1);
      $this.sl(-15986144);
      c.br(x - s * 0.7, y - s * 0.06, x - s * 0.2, y + s * 0.12, $this.hl_1);
      c.br(x - s * 0.54, y - s * 0.22, x - s * 0.36, y + s * 0.28, $this.hl_1);
      c.gl(x + s * 0.4, y + s * 0.15, s * 0.13, $this.hl_1);
      c.gl(x + s * 0.7, y - s * 0.1, s * 0.13, $this.hl_1);
      break;
    default:
      $this.ql(-6773580, s * 0.14);
      $this.rl(c, SceneSet$icon$lambda_1(x, s, y));
      c.dl(x - s * 0.9, y - s * 0.5, x + s * 0.9, y - s * 0.5, $this.hl_1);
      break;
  }
}
function stat($this) {
  var n = SystemClock_instance.x1b();
  if (!equalsLong($this.q1a_1, new Long(0, 0)) && compare(subtract(n, $this.q1a_1), new Long(30000, 0)) < 0)
    return Unit_instance;
  $this.q1a_1 = n;
  // Inline function 'kotlin.let' call
  var it = Phone_instance.y1b($this.hj_1);
  $this.r1a_1 = it.f8_1;
  $this.s1a_1 = it.g8_1;
}
function disk($this) {
  stat($this);
  return $this.r1a_1;
}
function ram($this) {
  stat($this);
  return $this.s1a_1;
}
function dock($this, c, w, h, t) {
  var home = $this.nl_1 >= 0;
  var y0 = deskTop($this, h);
  // Inline function 'kotlin.math.max' call
  var a = $this.oq_1;
  var warmK = Math.max(a, 0.25);
  var inductionVariable = 0;
  if (inductionVariable <= 4)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var base = y0 + (h - y0) * (0.4 + 0.13 * i);
      var col = $this.lr($this.lr(4864666, 13130378, i / 4.0), $this.lr(2775706, 14191194, i / 4.0), $this.nq_1 * 0.6 + warmK * 0.3);
      $this.sl(-1);
      $this.hl_1.pk_1 = $this.z10(0.0, base - 120, 0.0, base + 330, $this.zq(col, 0.75), $this.zq($this.lr(col, 0, 0.8), 0.9), TileMode_CLAMP_getInstance());
      $this.rl(c, SceneSet$dock$lambda(h, w, base, i, t));
      $this.hl_1.pk_1 = null;
    }
     while (inductionVariable <= 4);
  var m = y0 + 26;
  $this.sl($this.zq(525838, 0.72));
  c.br(-40.0, y0 - 14, w + 40, y0 + 44, $this.hl_1);
  $this.sl(-3619632);
  c.gl(40.0, m - 10, 9.0, $this.hl_1);
  c.gl(56.0, m - 10, 9.0, $this.hl_1);
  $this.sl(-16251378);
  c.gl(60.0, m - 13, 7.0, $this.hl_1);
  $this.xw(c, 'Nightglow', 80.0, m, 26.0, -3619632, 300.0, Companion_getInstance_15().tn_1, Align_LEFT_getInstance());
  if (w > 800) {
    $this.xw(c, 'File    Edit    View', 230.0, m, 25.0, -6251348, 300.0, Companion_getInstance_15().sn_1, Align_LEFT_getInstance());
  }
  $this.xw(c, '' + $this.ab_1.mr_1 + '%    ' + day($this, 'EEE MMM d') + '    ' + clock12($this), w - 30, m, 25.0, -3619632, 460.0, Companion_getInstance_15().sn_1, Align_RIGHT_getInstance());
  // Inline function 'kotlin.math.min' call
  var b = w / 4.3;
  var s = Math.min(250.0, b);
  var gx = 40.0;
  var gy = y0 + (home ? h * 0.14 : 80.0);
  var a0 = dock$tile(gx, s, gy, 0);
  glass($this, c, a0.or_1, a0.pr_1, a0.qr_1, a0.rr_1, 44.0, 789012, 0.72, 1439219928);
  // Inline function 'kotlin.text.uppercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$2 = day($this, 'EEEE').toUpperCase();
  $this.xn(c, tmp$ret$2, a0.uw(), a0.pr_1 + s * 0.27, s * 0.11, -2594198, s * 0.8, Companion_getInstance_15().tn_1);
  $this.xn(c, day($this, 'd'), a0.uw(), a0.pr_1 + s * 0.74, s * 0.46, -3093288);
  var a1 = dock$tile(gx, s, gy, 1);
  glass($this, c, a1.or_1, a1.pr_1, a1.qr_1, a1.rr_1, 44.0, 789012, 0.72, 1439219928);
  var wx = $this.xy_1;
  if (!(wx == null)) {
    $this.xn(c, '' + wx.o13_1 + '\xB0', a1.uw(), a1.pr_1 + s * 0.52, s * 0.34, -3093288);
    $this.xn(c, wx.n13_1, a1.uw(), a1.pr_1 + s * 0.76, s * 0.12, -5719856, s * 0.86);
  } else {
    meter($this, c, a1.uw(), a1.z1b(), s * 0.3, disk($this), -5211432, 'day');
  }
  var a2 = dock$tile(gx, s, gy, 2);
  glass($this, c, a2.or_1, a2.pr_1, a2.qr_1, a2.rr_1, 44.0, 789012, 0.72, 1439219928);
  meter($this, c, a2.uw(), a2.z1b(), s * 0.3, $this.ab_1.mr_1 / 100.0, $this.ab_1.mr_1 <= 20 ? -2594756 : -9779062, '' + $this.ab_1.mr_1 + '%');
  var wy = gy + s + 60;
  var db = home ? h - 30 : h - 60;
  var dh = home ? 190.0 : 120.0;
  if (db - dh - wy > 330) {
    var tmp = w * 0.12;
    var tmp0 = w * 0.9;
    // Inline function 'kotlin.math.min' call
    var b_0 = w * 0.12 + 760;
    var tmp_0 = Math.min(tmp0, b_0);
    var tmp0_0 = db - dh - 60;
    // Inline function 'kotlin.math.min' call
    var b_1 = wy + 520;
    var tmp$ret$5 = Math.min(tmp0_0, b_1);
    var r = new RectF(tmp, wy, tmp_0, tmp$ret$5);
    glass($this, c, r.or_1, r.pr_1, r.qr_1, r.rr_1, 22.0, 920598, 0.95, 2007539896);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 2)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        // Inline function 'kotlin.intArrayOf' call
        var tmp$ret$6 = new Int32Array([-3646896, -3628992, -10966952]);
        $this.sl(tmp$ret$6[i_0]);
        c.gl(r.or_1 + 30 + imul_0(i_0, 32), r.pr_1 + 28, 9.5, $this.hl_1);
      }
       while (inductionVariable_0 <= 2);
    $this.xn(c, 'Photos', r.uw(), r.pr_1 + 37, 25.0, -5725004);
    picture($this, c, new RectF(r.or_1 + 3, r.pr_1 + 56, r.qr_1 - 3, r.rr_1 - 4), t);
  }
  var tmp_1;
  if (home) {
    tmp_1 = w * 0.47;
  } else {
    // Inline function 'kotlin.math.min' call
    var a_0 = w * 0.44;
    tmp_1 = Math.min(a_0, 370.0);
  }
  var dw = tmp_1;
  glass($this, c, w / 2 - dw, db - dh, w / 2 + dw, db, home ? 56.0 : 34.0, 1709604, 0.66, 1724432600);
  if (!home) {
    var inductionVariable_1 = 0;
    if (inductionVariable_1 <= 5)
      do {
        var i_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var x = w / 2 - dw + 62 + i_1 * (dw * 2 - 124) / 5;
        var tmp_2;
        if (i_1 === (numberToInt(t / 5) % 6 | 0)) {
          // Inline function 'kotlin.math.sin' call
          var x_0 = t * 5;
          // Inline function 'kotlin.math.abs' call
          var x_1 = Math.sin(x_0);
          var tmp_3 = Math.abs(x_1) * 26;
          // Inline function 'kotlin.math.max' call
          var b_2 = 1 - t % 5.0 / 2;
          tmp_2 = tmp_3 * Math.max(0.0, b_2);
        } else {
          tmp_2 = 0.0;
        }
        var bob = tmp_2;
        var y = db - dh / 2 - bob;
        // Inline function 'kotlin.intArrayOf' call
        var tmp$ret$11 = new Int32Array([3832008, 13142586, 9064632, 3840618, 6975616, 12077674]);
        $this.sl($this.lr(tmp$ret$11[i_1], 0, 0.35));
        c.jr(x - 38, y - 38, x + 38, y + 38, 20.0, 20.0, $this.hl_1);
        icon($this, c, i_1 < 5 ? i_1 : 2, x, y, 20.0, t);
      }
       while (inductionVariable_1 <= 5);
  }
}
function terminal($this, c, w, h, t) {
  var home = $this.nl_1 >= 0;
  var y0 = deskTop($this, h);
  var b = h - (home ? 230.0 : 60.0);
  $this.v1a_1 = $this.v1a_1 + $this.za_1;
  if ($this.v1a_1 > 0.5) {
    $this.v1a_1 = 0.0;
    var inductionVariable = 0;
    if (inductionVariable < 47)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.u1a_1[i] = $this.u1a_1[i + 1 | 0];
      }
       while (inductionVariable < 47);
    $this.u1a_1[47] = coerceIn(ram($this) * 0.7 + 0.28 * $this.hb_1.l12(), 0.0, 1.0);
  }
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 5)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var inductionVariable_1 = 0;
      if (inductionVariable_1 <= 8)
        do {
          var k = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var x = w * (i_0 + (k % 2 | 0) * 0.5) / 5.0;
          var y = y0 + (h - y0) * k / 8.0;
          // Inline function 'kotlin.math.sin' call
          var x_0 = t * 0.6 + i_0 + k * 1.3;
          var tmp$ret$0 = Math.sin(x_0);
          $this.ql($this.zq(3828314, 0.16 + 0.12 * tmp$ret$0), 2.4);
          $this.rl(c, SceneSet$terminal$lambda(w, x, y));
        }
         while (inductionVariable_1 <= 8);
    }
     while (inductionVariable_0 <= 5);
  $this.sl(-16117746);
  c.br(-40.0, y0 - 14, w + 40, y0 + 42, $this.hl_1);
  $this.xw(c, 'Activities', 34.0, y0 + 26, 25.0, -5717836, 300.0, Companion_getInstance_15().sn_1, Align_LEFT_getInstance());
  $this.xn(c, day($this, 'EEE MMM d') + '  ' + clock12($this), w / 2, y0 + 26, 25.0, -4140856, 420.0, Companion_getInstance_15().tn_1);
  $this.xw(c, '' + $this.ab_1.mr_1 + '%', w - 34, y0 + 26, 25.0, -5717836, 200.0, Companion_getInstance_15().sn_1, Align_RIGHT_getInstance());
  // Inline function 'kotlin.Long.div' call
  var this_0 = SystemClock_instance.x1b();
  var up = divide(this_0, fromInt(60000));
  // Inline function 'kotlin.math.min' call
  var a = w - 70;
  var wide = Math.min(a, 980.0);
  var l = 35.0;
  var tt = y0 + (home ? h * 0.12 : 74.0);
  // Inline function 'kotlin.math.min' call
  var b_0 = wide / 34.0;
  var fs = Math.min(29.0, b_0);
  var lh = fs * 1.42;
  var tmp = to('OS', 'Android ');
  // Inline function 'kotlin.text.replaceFirstChar' call
  var tmp_0;
  // Inline function 'kotlin.text.isNotEmpty' call
  if (charSequenceLength('web') > 0) {
    // Inline function 'kotlin.text.uppercase' call
    var this_1 = charCodeAt('web', 0);
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$6 = toString(this_1).toUpperCase();
    tmp_0 = toString_1(tmp$ret$6) + substring_0('web', 1);
  } else {
    tmp_0 = 'web';
  }
  var tmp$ret$4 = tmp_0;
  var tmp_1 = to('Phone', tmp$ret$4 + ' app');
  var tmp0_elvis_lhs = System_instance.a1c('os.version');
  var tmp_2 = to('Kernel', substringBefore(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs, '-'));
  // Inline function 'kotlin.Long.div' call
  var tmp_3 = divide(up, fromInt(1440)).toString();
  // Inline function 'kotlin.Long.rem' call
  // Inline function 'kotlin.Long.div' call
  var this_2 = modulo(up, fromInt(1440));
  var tmp_4 = divide(this_2, fromInt(60)).toString();
  // Inline function 'kotlin.Long.rem' call
  var tmp$ret$13 = modulo(up, fromInt(60));
  var tmp_5 = to('Uptime', tmp_3 + 'd ' + tmp_4 + 'h ' + tmp$ret$13.toString() + 'm');
  var tmp_6 = to('Battery', '' + $this.ab_1.mr_1 + '%' + ($this.ab_1.nr_1 ? ' charging' : ''));
  var tmp_7 = to('Memory', '' + numberToInt(ram($this) * 100) + '% used');
  var tmp_8 = to('Disk', '' + numberToInt(disk($this) * 100) + '% used');
  var tmp1_safe_receiver = $this.xy_1;
  var tmp_9;
  if (tmp1_safe_receiver == null) {
    tmp_9 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_9 = '' + tmp1_safe_receiver.o13_1 + '\xB0 ' + tmp1_safe_receiver.n13_1;
  }
  var tmp2_elvis_lhs = tmp_9;
  var tmp_10 = to('Weather', tmp2_elvis_lhs == null ? 'not set' : tmp2_elvis_lhs);
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = $this.bb_1.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp_11 = sum;
    sum = tmp_11 + element.jc_1 | 0;
  }
  var tmp$ret$16 = sum;
  var info = listOf_0([tmp, tmp_1, tmp_2, tmp_5, tmp_6, tmp_7, tmp_8, tmp_10, to('Waiting', '' + tmp$ret$16 + ' notifications')]);
  var tmp0 = b - tt - 20;
  // Inline function 'kotlin.math.min' call
  var b_1 = lh * 17.0;
  var th = Math.min(tmp0, b_1);
  glass($this, c, l, tt, l + wide, tt + th, 16.0, 396298, 0.95, -13281206);
  $this.sl(-15523557);
  c.jr(l + 2, tt + 2, l + wide - 2, tt + 46, 15.0, 15.0, $this.hl_1);
  $this.xn(c, 'nightglow: ~', l + wide / 2, tt + 33, 24.0, -7690086, 400.0, $this.t1a_1);
  $this.ql(-7690086, 3.0);
  c.dl(l + wide - 38, tt + 17, l + wide - 24, tt + 31, $this.hl_1);
  c.dl(l + wide - 38, tt + 31, l + wide - 24, tt + 17, $this.hl_1);
  c.wl();
  c.z13(l + 4, tt + 48, l + wide - 4, tt + th - 4);
  var y_0 = {_v: tt + 48 + lh};
  var x_1 = l + 26;
  var cyc = t % 40.0;
  var cmd = 'neofetch';
  var typed = numberToInt(cyc * 7);
  terminal$out(x_1, $this, c, y_0, fs, l, wide, '~ $ ' + take_0(cmd, typed) + (typed < 8 && (numberToInt(t * 3) % 2 | 0) === 0 ? '_' : ''), -8664950);
  y_0._v = y_0._v + lh * 1.2;
  if (typed > 9) {
    var art = listOf_0(["   .-''-.  ", '  /  () \\ ', ' |  .--. | ', ' | (    )| ', "  \\ `--'/ ", "   `-..-'  ", '   |    |  ']);
    var ax = x_1 + fs * 7.4;
    var y1 = y_0._v;
    var iterator = art.g();
    var index = 0;
    while (iterator.h()) {
      var i_1 = index;
      index = index + 1 | 0;
      var s = iterator.i();
      if ((typed - 10 | 0) > i_1) {
        terminal$out(x_1, $this, c, y_0, fs, l, wide, s, $this.lr(5947530, 5937872, i_1 / 7.0));
        y_0._v = y_0._v + lh;
      }
    }
    y_0._v = y1;
    var iterator_0 = info.g();
    var index_0 = 0;
    while (iterator_0.h()) {
      var i_2 = index_0;
      index_0 = index_0 + 1 | 0;
      var q = iterator_0.i();
      if ((typed - 10 | 0) > i_2) {
        terminal$out(x_1, $this, c, y_0, fs, l, wide, q.f8_1 + ':', -9785184, ax);
        terminal$out(x_1, $this, c, y_0, fs, l, wide, q.g8_1, -4667200, ax + fs * 5.6);
        y_0._v = y_0._v + lh;
      }
    }
    y_0._v = y_0._v + lh * 0.5;
    var k2 = numberToInt((cyc - 6) * 9);
    if (k2 > 0) {
      var s2 = '~ $ cat today.txt';
      terminal$out(x_1, $this, c, y_0, fs, l, wide, take_0(s2, k2), -8664950);
      y_0._v = y_0._v + lh;
      if (k2 > 22) {
        terminal$out(x_1, $this, c, y_0, fs, l, wide, speech($this, numberToInt(t / 40)), -3622790);
        y_0._v = y_0._v + lh;
        terminal$out(x_1, $this, c, y_0, fs, l, wide, '~ $ ' + ((numberToInt(t * 2) % 2 | 0) === 0 ? '_' : ''), -8664950);
      }
    }
  }
  c.bm();
  if (b - tt - th > 260) {
    var gt = tt + th + 36;
    // Inline function 'kotlin.math.min' call
    var b_2 = gt + 330;
    var gb = Math.min(b, b_2);
    var tmp_12 = w - 35;
    // Inline function 'kotlin.math.min' call
    var a_0 = wide * 0.72;
    var gl = tmp_12 - Math.min(a_0, 700.0);
    glass($this, c, gl, gt, w - 35, gb, 16.0, 396298, 0.95, -13281206);
    $this.xw(c, 'Memory', gl + 24, gt + 38, 25.0, -7690086, 300.0, $this.t1a_1, Align_LEFT_getInstance());
    $this.xw(c, '' + numberToInt(ram($this) * 100) + '%', w - 58, gt + 38, 25.0, -8664950, 200.0, $this.t1a_1, Align_RIGHT_getInstance());
    var gw = w - 35 - gl - 40;
    var hh = gb - gt - 80;
    $this.ql(-15325665, 2.0);
    var inductionVariable_2 = 0;
    if (inductionVariable_2 <= 4)
      do {
        var i_3 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        c.dl(gl + 20, gt + 60 + hh * i_3 / 4, gl + 20 + gw, gt + 60 + hh * i_3 / 4, $this.hl_1);
      }
       while (inductionVariable_2 <= 4);
    $this.il_1.ex();
    var inductionVariable_3 = 0;
    if (inductionVariable_3 <= 47)
      do {
        var i_4 = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        var px = gl + 20 + gw * i_4 / 47;
        var py = gt + 60 + hh * (1 - $this.u1a_1[i_4]);
        if (i_4 === 0) {
          $this.il_1.in(px, py);
        } else {
          $this.il_1.nn(px, py);
        }
      }
       while (inductionVariable_3 <= 47);
    $this.ql(-10829686, 4.0);
    c.fx($this.il_1, $this.hl_1);
  }
}
function SceneSet$headShow$lambda($x, $y) {
  return function ($this$shape) {
    $this$shape.in($x - 16, $y + 18);
    $this$shape.nn($x + 20, $y + 18);
    $this$shape.nn($x + 2, $y + 50);
    $this$shape.ln();
    return Unit_instance;
  };
}
function SceneSet$limb$lambda($x1, $y1, $mx, $my, $x2, $y2) {
  return function ($this$shape) {
    $this$shape.in($x1, $y1);
    $this$shape.kn($mx, $my, $x2, $y2);
    return Unit_instance;
  };
}
function SceneSet$person$lambda($hx, $sh, $sn, $hip, $s2) {
  return function ($this$shape) {
    $this$shape.in($hx._v - 48, $sh);
    $this$shape.kn($hx._v - 130 - $sn * 24, $sh + 130, $hx._v - 96 - $sn * 44, $hip + 104);
    $this$shape.kn($hx._v, $hip + 74 + $s2 * 10, $hx._v + 96 - $sn * 44, $hip + 104);
    $this$shape.kn($hx._v + 130 - $sn * 24, $sh + 130, $hx._v + 48, $sh);
    $this$shape.ln();
    return Unit_instance;
  };
}
function SceneSet$person$lambda$lambda($hx, $sh, $hip) {
  return function ($this$shape) {
    $this$shape.in($hx._v - 60, $sh + 8);
    $this$shape.kn($hx._v, $sh - 20, $hx._v + 60, $sh + 8);
    $this$shape.nn($hx._v * 0.5 + 46, $hip + 20);
    $this$shape.kn($hx._v * 0.5, $hip + 36, $hx._v * 0.5 - 46, $hip + 20);
    $this$shape.ln();
    return Unit_instance;
  };
}
function SceneSet$person$lambda_0(this$0, $c, $hx, $sh, $hip) {
  return function () {
    this$0.rl($c, SceneSet$person$lambda$lambda($hx, $sh, $hip));
    return Unit_instance;
  };
}
function SceneSet$person$lambda_1($cx, $cy) {
  return function ($this$shape) {
    $this$shape.in($cx - 32, $cy - 40);
    $this$shape.nn($cx + 32, $cy - 40);
    $this$shape.nn($cx + 38, $cy - 20);
    $this$shape.nn($cx, $cy + 26);
    $this$shape.nn($cx - 38, $cy - 20);
    $this$shape.ln();
    return Unit_instance;
  };
}
function SceneSet$person$lambda_2($cx, $sh) {
  return function ($this$shape) {
    $this$shape.in($cx - 62, $sh + 6);
    var inductionVariable = 0;
    var tmp;
    if (inductionVariable <= 4) {
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this$shape.nn($cx - 50 + k * 25.0, $sh + 44);
        $this$shape.nn($cx - 37 + k * 25.0, $sh + 14);
      }
       while (inductionVariable <= 4);
      tmp = Unit_instance;
    }
    $this$shape.nn($cx + 62, $sh + 6);
    $this$shape.ln();
    return Unit_instance;
  };
}
function SceneSet$person$lambda_3($cx, $cy, $t) {
  return function ($this$shape) {
    $this$shape.in($cx - 28, $cy - 6);
    var inductionVariable = 0;
    var tmp;
    if (inductionVariable <= 7) {
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp_0 = $cx - 28 + k * 8.0;
        var tmp_1 = $cy - 6;
        // Inline function 'kotlin.math.sin' call
        var x = $t * 8 + k * 1.7;
        var tmp$ret$0 = Math.sin(x);
        $this$shape.nn(tmp_0, tmp_1 + tmp$ret$0 * 18);
      }
       while (inductionVariable <= 7);
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function SceneSet$person$lambda_4($cx, $hip, $s2) {
  return function ($this$shape) {
    $this$shape.in($cx - 44, $hip - 10);
    var inductionVariable = 0;
    var tmp;
    if (inductionVariable <= 6) {
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this$shape.kn($cx - 118 + k * 39.0 - 20, $hip + 40 + $s2 * 8, $cx - 118 + k * 39.0, $hip + 22 + imul_0(k % 2 | 0, 16) + $s2 * 6);
      }
       while (inductionVariable <= 6);
      tmp = Unit_instance;
    }
    $this$shape.nn($cx + 44, $hip - 10);
    $this$shape.ln();
    return Unit_instance;
  };
}
function SceneSet$person$lambda_5($hx, $k, $hy, $hh) {
  return function ($this$shape) {
    $this$shape.in($hx._v + imul_0($k, 20) - 18, $hy - $hh * 0.5);
    $this$shape.nn($hx._v + imul_0($k, 30), $hy - $hh - 62 + imul_0(abs_0($k), 12));
    $this$shape.nn($hx._v + imul_0($k, 20) + 18, $hy - $hh * 0.5);
    $this$shape.ln();
    return Unit_instance;
  };
}
function SceneSet$person$lambda_6($hx, $hw, $hy, $hh, $sn) {
  return function ($this$shape) {
    $this$shape.in($hx._v - $hw * 0.86, $hy - $hh * 0.62);
    $this$shape.kn($hx._v - 20, $hy - $hh * 1.9, $hx._v + 96 + $sn * 14, $hy - $hh * 1.35);
    $this$shape.kn($hx._v + 60, $hy - $hh * 1.1, $hx._v + $hw * 0.86, $hy - $hh * 0.62);
    $this$shape.kn($hx._v, $hy - $hh * 0.95, $hx._v - $hw * 0.86, $hy - $hh * 0.62);
    return Unit_instance;
  };
}
function SceneSet$person$lambda_7($hx, $hw, $hy, $hh) {
  return function ($this$shape) {
    $this$shape.in($hx._v - $hw * 0.84, $hy - $hh * 0.62);
    $this$shape.kn($hx._v, $hy - $hh * 0.98, $hx._v + $hw * 0.84, $hy - $hh * 0.62);
    return Unit_instance;
  };
}
function SceneSet$person$lambda_8($hx, $hy, $hh) {
  return function ($this$shape) {
    $this$shape.in($hx._v - 50, $hy - $hh + 10);
    $this$shape.nn($hx._v - 56, $hy - $hh - 40);
    $this$shape.nn($hx._v - 24, $hy - $hh - 14);
    $this$shape.nn($hx._v, $hy - $hh - 54);
    $this$shape.nn($hx._v + 24, $hy - $hh - 14);
    $this$shape.nn($hx._v + 56, $hy - $hh - 40);
    $this$shape.nn($hx._v + 50, $hy - $hh + 10);
    $this$shape.ln();
    return Unit_instance;
  };
}
function face$build(this$0, $hd, eyeR, asp, wink, shut, glance, $t, open, l, fw, u, fh, jaw) {
  var n = 0;
  var inductionVariable = 0;
  var last = this$0.i1a_1;
  if (inductionVariable <= last)
    do {
      var j = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = 0;
      var last_0 = this$0.i1a_1;
      if (inductionVariable_0 <= last_0)
        do {
          var k = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var a0 = k / this$0.i1a_1;
          var b0 = j / this$0.i1a_1;
          var dx = 0.0;
          var dy = 0.0;
          var inductionVariable_1 = 0;
          if (inductionVariable_1 <= 1)
            do {
              var e = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              var ex = e === 0 ? $hd.g1b_1 : $hd.i1b_1;
              var ey = e === 0 ? $hd.h1b_1 : $hd.j1b_1;
              var qx = (a0 - ex) / (eyeR * 1.7);
              var qy = (b0 - ey) / (eyeR * 1.25 * asp);
              // Inline function 'kotlin.math.exp' call
              var x = -(qx * qx + qy * qy);
              var g = Math.exp(x);
              var close = wink && e === 1 ? 1.0 : shut;
              dy = dy - (b0 - ey) * g * close * 1.0;
              dx = dx + glance * g * eyeR * 0.17;
              var tmp = dy;
              var tmp_0 = g * eyeR * asp * 0.16;
              // Inline function 'kotlin.math.sin' call
              var x_0 = $t * 1.7;
              // Inline function 'kotlin.math.max' call
              var b = Math.sin(x_0);
              dy = tmp - tmp_0 * Math.max(0.0, b);
            }
             while (inductionVariable_1 <= 1);
          if (jaw) {
            var side = (a0 - $hd.k1b_1) / ($hd.m1b_1 * 1.9);
            var tmp_1 = dy;
            // Inline function 'kotlin.math.exp' call
            var x_1 = -side * side * 1.6;
            dy = tmp_1 + open * Math.exp(x_1) * (1 - 0.35 * coerceIn((b0 - $hd.l1b_1) / (1.001 - $hd.l1b_1), 0.0, 1.0));
          }
          var _unary__edvuaz = n;
          n = _unary__edvuaz + 1 | 0;
          this$0.j1a_1[_unary__edvuaz] = l + (a0 + dx) * fw;
          var _unary__edvuaz_0 = n;
          n = _unary__edvuaz_0 + 1 | 0;
          this$0.j1a_1[_unary__edvuaz_0] = u + (b0 + dy) * fh;
        }
         while (!(k === last_0));
    }
     while (!(j === last));
}
function SceneSet$face$lambda($mx, $mw, $my, $drop) {
  return function ($this$shape) {
    $this$shape.in($mx - $mw, $my);
    $this$shape.kn($mx, $my - $drop * 0.12, $mx + $mw, $my);
    $this$shape.kn($mx, $my + $drop * 2, $mx - $mw, $my);
    return Unit_instance;
  };
}
function SceneSet$picture$lambda($r) {
  return function ($this$shape) {
    $this$shape.in($r.or_1, $r.rr_1);
    $this$shape.nn($r.or_1 + $r.vr() * 0.3, $r.pr_1 + $r.yw() * 0.45);
    $this$shape.nn($r.or_1 + $r.vr() * 0.5, $r.pr_1 + $r.yw() * 0.72);
    $this$shape.nn($r.or_1 + $r.vr() * 0.68, $r.pr_1 + $r.yw() * 0.56);
    $this$shape.nn($r.qr_1, $r.rr_1);
    $this$shape.ln();
    return Unit_instance;
  };
}
function SceneSet$windows$lambda($x, $y, $r) {
  return function ($this$shape) {
    $this$shape.in($x, $y);
    $this$shape.jn($x - $r * 0.6, $y - $r * 0.3, $x - $r * 0.4, $y - $r * 1.02, $x, $y - $r);
    $this$shape.jn($x + $r * 0.4, $y - $r * 1.02, $x + $r * 0.6, $y - $r * 0.3, $x, $y);
    return Unit_instance;
  };
}
function SceneSet$card$lambda($x, $y) {
  return function ($this$shape) {
    $this$shape.in($x, $y - 18);
    $this$shape.nn($x + 13, $y);
    $this$shape.nn($x, $y + 18);
    $this$shape.nn($x - 13, $y);
    $this$shape.ln();
    return Unit_instance;
  };
}
function SceneSet$icon$lambda($x, $s, $y) {
  return function ($this$shape) {
    $this$shape.in($x - $s, $y + $s * 0.8);
    $this$shape.nn($x - $s, $y - $s * 0.8);
    $this$shape.nn($x - $s * 0.2, $y - $s * 0.8);
    $this$shape.nn($x, $y - $s * 0.5);
    $this$shape.nn($x + $s, $y - $s * 0.5);
    $this$shape.nn($x + $s, $y + $s * 0.8);
    $this$shape.ln();
    return Unit_instance;
  };
}
function SceneSet$icon$lambda_0($x, $s, $y) {
  return function ($this$shape) {
    $this$shape.in($x - $s * 0.2, $y + $s * 0.5);
    $this$shape.nn($x - $s * 0.2, $y - $s * 0.7);
    $this$shape.nn($x + $s * 0.9, $y - $s * 0.9);
    $this$shape.nn($x + $s * 0.9, $y + $s * 0.3);
    return Unit_instance;
  };
}
function SceneSet$icon$lambda_1($x, $s, $y) {
  return function ($this$shape) {
    $this$shape.in($x - $s * 0.7, $y - $s * 0.5);
    $this$shape.nn($x - $s * 0.5, $y + $s * 0.9);
    $this$shape.nn($x + $s * 0.5, $y + $s * 0.9);
    $this$shape.nn($x + $s * 0.7, $y - $s * 0.5);
    return Unit_instance;
  };
}
function SceneSet$dock$lambda($h, $w, $base, $i, $t) {
  return function ($this$shape) {
    $this$shape.in(-40.0, $h + 40);
    var x = -40.0;
    while (x <= $w + 40) {
      var tmp = x;
      // Inline function 'kotlin.math.sin' call
      var x_0 = x * 0.0038 + $i * 1.3 + $t * 0.06;
      var tmp$ret$0 = Math.sin(x_0);
      var tmp_0 = $base + tmp$ret$0 * 80;
      // Inline function 'kotlin.math.sin' call
      var x_1 = x * 0.0021 - $i + $t * 0.04;
      var tmp$ret$1 = Math.sin(x_1);
      $this$shape.nn(tmp, tmp_0 + tmp$ret$1 * 60);
      x = x + 24;
    }
    $this$shape.nn($w + 40, $h + 40);
    $this$shape.ln();
    return Unit_instance;
  };
}
function dock$tile(gx, s, gy, i) {
  var x = gx + i * (s + 24);
  return new RectF(x, gy, x + s, gy + s);
}
function SceneSet$terminal$lambda($w, $x, $y) {
  return function ($this$shape) {
    var inductionVariable = 0;
    var tmp;
    if (inductionVariable <= 5) {
      do {
        var q = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var an = q * 6.2831855 / 6 + 0.52;
        var r = $w / 10.4;
        if (q === 0) {
          // Inline function 'kotlin.math.cos' call
          var tmp$ret$0 = Math.cos(an);
          var tmp_0 = $x + tmp$ret$0 * r;
          // Inline function 'kotlin.math.sin' call
          var tmp$ret$1 = Math.sin(an);
          $this$shape.in(tmp_0, $y + tmp$ret$1 * r);
        } else {
          // Inline function 'kotlin.math.cos' call
          var tmp$ret$2 = Math.cos(an);
          var tmp_1 = $x + tmp$ret$2 * r;
          // Inline function 'kotlin.math.sin' call
          var tmp$ret$3 = Math.sin(an);
          $this$shape.nn(tmp_1, $y + tmp$ret$3 * r);
        }
      }
       while (inductionVariable <= 5);
      tmp = Unit_instance;
    }
    $this$shape.ln();
    return Unit_instance;
  };
}
function terminal$out(x, this$0, $c, y, fs, l, wide, s, col, at) {
  at = at === VOID ? x : at;
  return this$0.xw($c, s, at, y._v, fs, col, l + wide - at - 16, this$0.t1a_1, Align_LEFT_getInstance());
}
function SceneSet(ctx) {
  Companion_getInstance_12();
  AppScenes.call(this, ctx);
  this.d1a_1 = emptyList();
  this.e1a_1 = null;
  this.f1a_1 = null;
  this.g1a_1 = '';
  this.h1a_1 = new Path();
  this.i1a_1 = 14;
  this.j1a_1 = new Float32Array(imul_0(imul_0(this.i1a_1 + 1 | 0, this.i1a_1 + 1 | 0), 2));
  this.k1a_1 = 9.0;
  this.l1a_1 = -1;
  this.m1a_1 = ArrayList_init_$Create$();
  this.n1a_1 = 0;
  this.o1a_1 = ArrayList_init_$Create$();
  this.p1a_1 = ArrayList_init_$Create$();
  this.q1a_1 = new Long(0, 0);
  this.r1a_1 = 0.5;
  this.s1a_1 = 0.5;
  this.t1a_1 = Companion_getInstance_15().un_1;
  var tmp = this;
  var tmp_0 = 0;
  var tmp_1 = new Float32Array(48);
  while (tmp_0 < 48) {
    tmp_1[tmp_0] = 0.3;
    tmp_0 = tmp_0 + 1 | 0;
  }
  tmp.u1a_1 = tmp_1;
  this.v1a_1 = 0.0;
}
protoOf(SceneSet).b1c = function (c, scene, w, h, t, ev) {
  var tmp;
  switch (scene) {
    case 0:
      this.p10(c, w, h, t, ev);
      tmp = Unit_instance;
      break;
    case 1:
      this.r10(c, w, h, t, ev);
      tmp = Unit_instance;
      break;
    case 2:
      this.s10(c, w, h, t, ev);
      tmp = Unit_instance;
      break;
    case 3:
      this.w10(c, w, h, t, ev);
      tmp = Unit_instance;
      break;
    case 4:
      this.sz(c, w, h, t, ev);
      tmp = Unit_instance;
      break;
    case 5:
      this.yz(c, w, h, t, ev);
      tmp = Unit_instance;
      break;
    case 7:
      this.cy(c, w, h, t);
      tmp = Unit_instance;
      break;
    case 8:
      this.ao(c, w, h, t);
      tmp = Unit_instance;
      break;
    case 9:
      this.dy(c, w, h, t);
      tmp = Unit_instance;
      break;
    case 10:
      this.fy(c, w, h, t, ev);
      tmp = Unit_instance;
      break;
    case 11:
      this.gy(c, w, h, t);
      tmp = Unit_instance;
      break;
    case 12:
      this.px(c, w, h, t);
      tmp = Unit_instance;
      break;
    case 13:
      this.qx(c, w, h, t);
      tmp = Unit_instance;
      break;
    case 14:
      this.rx(c, w, h, t);
      tmp = Unit_instance;
      break;
    case 15:
      this.sx(c, w, h, t);
      tmp = Unit_instance;
      break;
    case 16:
      this.wx(c, w, h, t, ev);
      tmp = Unit_instance;
      break;
    case 17:
      this.xx(c, w, h, t, ev);
      tmp = Unit_instance;
      break;
    case 18:
      this.hy(c, w, h, t);
      tmp = Unit_instance;
      break;
    case 19:
      this.iy(c, w, h, t);
      tmp = Unit_instance;
      break;
    case 20:
      this.jy(c, w, h, t);
      tmp = Unit_instance;
      break;
    case 21:
      this.ky(c, w, h, t, ev);
      tmp = Unit_instance;
      break;
    case 22:
      this.ly(c, w, h, t);
      tmp = Unit_instance;
      break;
    case 23:
      this.dr(c, w, h, t);
      tmp = Unit_instance;
      break;
    case 24:
      this.kr(c, w, h, t);
      tmp = Unit_instance;
      break;
    case 25:
      this.dx(c, w, h, t);
      tmp = Unit_instance;
      break;
    case 26:
      headShow(this, c, w, h, t);
      tmp = Unit_instance;
      break;
    case 27:
      photo(this, c, w, h, t);
      tmp = Unit_instance;
      break;
    case 31:
      video(this, c, w, h);
      tmp = Unit_instance;
      break;
    case 28:
      windows(this, c, w, h, t);
      tmp = Unit_instance;
      break;
    case 29:
      dock(this, c, w, h, t);
      tmp = Unit_instance;
      break;
    case 30:
      terminal(this, c, w, h, t);
      tmp = Unit_instance;
      break;
    default:
      tmp = Unit_instance;
      break;
  }
  return tmp;
};
protoOf(SceneSet).c1c = function (c, w, h, t) {
  switch (this.yy_1) {
    case 1:
    case 5:
      this.jz(c, w, h, t, 5.0);
      break;
    case 2:
      this.oz(c, w, h, t, 7.0, this.cz_1, 14);
      break;
    case 3:
      if (this.nq_1 < 0.6) {
        this.pz(c, w, h, t, 16);
      }

      break;
    case 4:
    case 6:
      this.oz(c, w, h, t, 12.0, this.bz_1, 14);
      break;
    case 7:
      this.c10(c, w, h, t);
      break;
  }
};
protoOf(SceneSet).d1c = function (k) {
  return this.xq(k);
};
protoOf(SceneSet).nx = function (scene, act, x, y, w, h, t) {
  if (scene === 26) {
    if (act === 0) {
      var tmp = this;
      var tmp0 = get_indices_2(this.m1a_1);
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.minByOrNull' call
        var iterator = tmp0.g();
        if (!iterator.h()) {
          tmp$ret$0 = null;
          break $l$block_0;
        }
        var minElem = iterator.i();
        if (!iterator.h()) {
          tmp$ret$0 = minElem;
          break $l$block_0;
        }
        var it = minElem;
        // Inline function 'kotlin.math.abs' call
        var x_0 = this.m1a_1.n(it).d1b_1 - x;
        var minValue = Math.abs(x_0);
        do {
          var e = iterator.i();
          // Inline function 'kotlin.math.abs' call
          var x_1 = this.m1a_1.n(e).d1b_1 - x;
          var v = Math.abs(x_1);
          if (compareTo(minValue, v) > 0) {
            minElem = e;
            minValue = v;
          }
        }
         while (iterator.h());
        tmp$ret$0 = minElem;
      }
      var tmp0_elvis_lhs = tmp$ret$0;
      tmp.l1a_1 = tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs;
      this.k1a_1 = 0.0;
    }
  } else {
    protoOf(AppScenes).nx.call(this, scene, act, x, y, w, h, t);
  }
};
function Button(id, x, y, r, part) {
  this.e1c_1 = id;
  this.f1c_1 = x;
  this.g1c_1 = y;
  this.h1c_1 = r;
  this.i1c_1 = part;
}
function squeeze($this) {
  return !$this.o1c_1 && $this.q1d() ? coerceAtMost($this.i1d_1 / 2400.0, 1.0) : 1.0;
}
function Companion_13() {
  Companion_instance_13 = this;
  this.r1d_1 = 8;
  this.s1d_1 = 0;
  this.t1d_1 = 1;
  this.u1d_1 = 2;
  this.v1d_1 = 3;
  this.w1d_1 = 4;
  this.x1d_1 = 5;
  this.y1d_1 = 6;
  this.z1d_1 = 7;
  this.a1e_1 = listOf_0(['Clock', 'Date and info', 'Notifications', 'Shortcuts', 'Music', 'Note', 'Sticker', 'Scene']);
}
var Companion_instance_13;
function Companion_getInstance_13() {
  if (Companion_instance_13 == null)
    new Companion_13();
  return Companion_instance_13;
}
function Painter$load$lambda(this$0) {
  return function (it) {
    this$0.k1c_1.f1e(it);
    return Unit_instance;
  };
}
function Painter$draw$lambda(this$0, $sz) {
  return function (id, bx, by) {
    this$0.p1d_1.e(new Button(id, bx, by, $sz * 1.35, 4));
    return Unit_instance;
  };
}
function Painter(ctx, prefs, redraw) {
  Companion_getInstance_13();
  this.j1c_1 = ctx;
  this.k1c_1 = prefs;
  this.l1c_1 = redraw;
  this.m1c_1 = new SceneSet(this.j1c_1);
  this.n1c_1 = new Clock(this.j1c_1);
  this.o1c_1 = this.k1c_1.c1e_1 > 0;
  this.p1c_1 = null;
  this.q1c_1 = 0;
  this.r1c_1 = '';
  this.s1c_1 = null;
  this.t1c_1 = null;
  this.u1c_1 = 0;
  this.v1c_1 = 0;
  this.w1c_1 = null;
  this.x1c_1 = emptyList();
  this.y1c_1 = '';
  this.z1c_1 = emptyList();
  this.a1d_1 = 0;
  this.b1d_1 = true;
  this.c1d_1 = false;
  this.d1d_1 = false;
  this.e1d_1 = 0;
  this.f1d_1 = 0;
  this.g1d_1 = 1.0;
  this.h1d_1 = 1080.0;
  this.i1d_1 = 2400.0;
  this.j1d_1 = 1.0;
  this.k1d_1 = 0.0;
  this.l1d_1 = 0.0;
  var tmp = this;
  var tmp_0 = 0;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_1 = Array(8);
  while (tmp_0 < 8) {
    // Inline function 'kotlin.floatArrayOf' call
    tmp_1[tmp_0] = new Float32Array([0.0, 0.0, 1.0]);
    tmp_0 = tmp_0 + 1 | 0;
  }
  tmp.m1d_1 = tmp_1;
  this.n1d_1 = null;
  var tmp_2 = this;
  var tmp_3 = 0;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_4 = Array(8);
  while (tmp_3 < 8) {
    tmp_4[tmp_3] = new RectF();
    tmp_3 = tmp_3 + 1 | 0;
  }
  tmp_2.o1d_1 = tmp_4;
  this.p1d_1 = ArrayList_init_$Create$();
}
protoOf(Painter).q1d = function () {
  return this.i1d_1 > 1700;
};
protoOf(Painter).g1e = function () {
  var tmp = this;
  var tmp0_elvis_lhs = this.p1c_1;
  tmp.q1c_1 = coerceIn_0(tmp0_elvis_lhs == null ? this.k1c_1.h1e() : tmp0_elvis_lhs, get_indices_2(Scenes_getInstance().oc_1));
  this.e1d_1 = this.k1c_1.i1e();
  this.f1d_1 = this.k1c_1.j1e();
  this.g1d_1 = this.k1c_1.k1e() / 100.0;
  this.v1c_1 = this.k1c_1.l1e(this.q1c_1);
  this.u1c_1 = this.k1c_1.m1e() === 0 && !((this.v1c_1 & 4) === 0) ? 1 : this.k1c_1.m1e();
  this.b1d_1 = this.k1c_1.n1e();
  this.c1d_1 = this.k1c_1.o1e();
  this.d1d_1 = this.k1c_1.p1e();
  this.y1c_1 = this.k1c_1.q1e();
  this.z1c_1 = take(this.k1c_1.r1e(), 6);
  var th = Scenes_getInstance().wd_1[coerceIn_0(this.k1c_1.s1e(), get_indices(Scenes_getInstance().wd_1))];
  var cc = this.k1c_1.t1e();
  this.m1c_1.ll_1 = th;
  this.a1d_1 = -16777216 | (cc > 0 ? Scenes_getInstance().wd_1[coerceIn_0(cc, get_indices(Scenes_getInstance().wd_1))] : !(th === 0) ? th : Scenes_getInstance().qc_1[this.q1c_1]);
  this.m1c_1.xy_1 = Weather_getInstance().f1f(this.j1c_1);
  this.m1c_1.ab_1 = this.k1c_1.g1f();
  this.m1c_1.bb_1 = NotifService_getInstance().h1f_1;
  this.m1c_1.ij_1 = Phone_instance.i1f(this.j1c_1);
  this.m1c_1.g1a_1 = this.k1c_1.j1f();
  this.m1c_1.n1a_1 = this.k1c_1.k1f();
  // Inline function 'kotlin.let' call
  var it = Phone_instance.l1f(this.j1c_1);
  this.m1c_1.gq_1 = it.f8_1;
  this.m1c_1.hq_1 = it.g8_1;
  // Inline function 'kotlin.apply' call
  var this_0 = this.m1c_1.zy_1;
  this_0.t12_1 = this.k1c_1.m1f() / 100.0;
  this_0.u12_1 = this.k1c_1.n1f() / 100.0;
  this_0.v12_1 = this.k1c_1.o1f() / 100.0;
  this_0.w12_1 = this.k1c_1.p1f() / 100.0;
  this_0.x12_1 = Scenes_getInstance().wd_1[coerceIn_0(this.k1c_1.q1f(), get_indices(Scenes_getInstance().wd_1))];
  this_0.y12_1 = this.k1c_1.r1f();
  this_0.z12_1 = this.k1c_1.s1f();
  this_0.a13_1 = this.k1c_1.t1f();
  this.m1c_1.nl_1 = this.o1c_1 ? this.b1d_1 ? 0.3 : 0.1 : -1.0;
  var now = Companion_instance_20.zm();
  this.m1c_1.yy_1 = this.k1c_1.w1f() > 0 ? this.k1c_1.w1f() : Scenes_getInstance().v1f(now.n(2) + 1 | 0, now.n(5), Weather_getInstance().u1f(this.j1c_1));
  if (this.q1c_1 === 10) {
    this.m1c_1.ey(this.k1c_1.x1f());
  }
  var tmp_0 = this.m1c_1;
  tmp_0.gb_1 = Painter$load$lambda(this);
  var tmp_1 = Pictures_getInstance().a1g(this.j1c_1, this.k1c_1.c1e_1) + '/';
  var tmp1_subject = this.q1c_1;
  var st = tmp_1 + (tmp1_subject === 27 || (tmp1_subject === 28 || tmp1_subject === 29) ? 1 : tmp1_subject === 26 ? 2 : tmp1_subject === 31 ? 3 : 0);
  if (!(st === this.r1c_1)) {
    this.r1c_1 = st;
    this.s1c_1 = Pictures_getInstance().c1g(Pictures_getInstance().b1g(this.j1c_1, this.k1c_1.c1e_1));
    this.m1c_1.e1a_1 = setOf_0([27, 28, 29]).z(this.q1c_1) ? Pictures_getInstance().c1g(Pictures_getInstance().d1g(this.j1c_1, this.k1c_1.c1e_1)) : null;
    this.m1c_1.d1a_1 = this.q1c_1 === 26 ? Pictures_getInstance().e1g(this.j1c_1) : emptyList();
    var tmp2_safe_receiver = this.t1c_1;
    if (tmp2_safe_receiver == null)
      null;
    else {
      tmp2_safe_receiver.ln();
    }
    this.t1c_1 = this.q1c_1 === 31 && Pictures_getInstance().f1g(this.j1c_1, this.k1c_1.c1e_1).i1g() ? new VideoFeed(Pictures_getInstance().f1g(this.j1c_1, this.k1c_1.c1e_1), this.l1c_1) : null;
    this.m1c_1.f1a_1 = this.t1c_1;
  }
  this.w1c_1 = this.k1c_1.k1g() ? Phone_instance.j1g(this.j1c_1) : null;
  var l = ArrayList_init_$Create$();
  var pw = this.m1c_1.ab_1;
  var a = listOfNotNull([this.k1c_1.p1g() ? toString_1(DateFormat_getInstance().o1g(DateFormat_getInstance().n1g(Companion_getInstance_19().m1g(), 'EEEMMMd'), now)) : null, this.k1c_1.q1g() ? '' + pw.mr_1 + '%' + (pw.nr_1 ? ' charging' : '') : null]);
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!a.o()) {
    l.e(joinToString_0(a, '   '));
  }
  var wx = this.m1c_1.xy_1;
  if (this.k1c_1.s1g() && !(wx == null)) {
    l.e('' + wx.o13_1 + '\xB0  ' + wx.n13_1);
  } else if ((this.q1c_1 === 4 || this.k1c_1.m1e() === 1) && Weather_getInstance().r1g(this.j1c_1) == null) {
    l.e('Set your city in Nightglow');
  }
  if (this.k1c_1.u1g() && !(this.q1c_1 === 25)) {
    var tmp3_safe_receiver = Phone_instance.t1g(this.j1c_1);
    if (tmp3_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      l.e(tmp3_safe_receiver);
    }
  }
  var tmp4_safe_receiver = this.w1c_1;
  if (tmp4_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    l.e(tmp4_safe_receiver);
  }
  this.x1c_1 = l;
  this.n1d_1 = null;
};
protoOf(Painter).v1g = function (on) {
  var tmp0_safe_receiver = this.t1c_1;
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    tmp0_safe_receiver.w1g(on);
    tmp = Unit_instance;
  }
  return tmp;
};
protoOf(Painter).x1g = function () {
  return this.q1c_1 === 20 || this.q1c_1 === 21;
};
protoOf(Painter).y1g = function (c, pw, ph, t, dt, ev, speed) {
  var tmp = this;
  var tmp0 = pw / 1080.0;
  // Inline function 'kotlin.math.min' call
  var b = ph / 1200.0;
  tmp.j1d_1 = Math.min(tmp0, b);
  this.h1d_1 = pw / this.j1d_1;
  this.i1d_1 = ph / this.j1d_1;
  if (!(this.n1d_1 === this.q1d())) {
    this.n1d_1 = this.q1d();
    var tmp_0 = this;
    var tmp_1 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_2 = Array(8);
    while (tmp_1 < 8) {
      var tmp_3 = tmp_1;
      tmp_2[tmp_3] = this.k1c_1.z1g(this.q1d(), tmp_3);
      tmp_1 = tmp_1 + 1 | 0;
    }
    tmp_0.m1d_1 = tmp_2;
  }
  c.fl(-16777216);
  c.wl();
  c.yl(this.j1d_1, this.j1d_1);
  this.m1c_1.za_1 = dt;
  this.m1c_1.kl_1 = (this.o1c_1 ? 1.12 : 0.42 + 0.58 * speed) * this.g1d_1;
  if (!this.o1c_1) {
    // Inline function 'kotlin.Long.div' call
    var this_0 = System_instance.zw();
    var m = divide(this_0, fromInt(60000));
    var tmp_4 = this;
    // Inline function 'kotlin.Long.rem' call
    // Inline function 'kotlin.Long.times' call
    var this_1 = modulo(m, fromInt(6283));
    // Inline function 'kotlin.math.sin' call
    var x = toNumber(this_1) * 0.7;
    tmp_4.k1d_1 = 14.0 * Math.sin(x);
    var tmp_5 = this;
    // Inline function 'kotlin.Long.rem' call
    // Inline function 'kotlin.Long.times' call
    var this_2 = modulo(m, fromInt(6283));
    // Inline function 'kotlin.math.cos' call
    var x_0 = toNumber(this_2) * 0.43;
    tmp_5.l1d_1 = 18.0 * Math.cos(x_0);
    c.xl(this.k1d_1, this.l1d_1);
  }
  var own = this.q1c_1 === 16 || this.q1c_1 === 17 || this.q1c_1 === 15;
  this.m1c_1.tx(this.q1c_1);
  this.m1c_1.ux(!((this.v1c_1 & 1) === 0) && !own);
  c.wl();
  // Inline function 'kotlin.run' call
  var s = this.m1d_1[7];
  c.xl(s[0] * this.h1d_1, s[1] * this.i1d_1);
  c.a1h(s[2], s[2], this.h1d_1 / 2, this.i1d_1 * 0.7);
  c.yl(squeeze(this), squeeze(this));
  var w = this.h1d_1 / squeeze(this);
  var h = this.i1d_1 / squeeze(this);
  this.o1d_1[7].sr(this.h1d_1 * 0.04, this.i1d_1 * 0.5, this.h1d_1 * 0.96, this.i1d_1 * 0.97);
  if (!((this.v1c_1 & 1) === 0) && Scenes_getInstance().oc_1.n(this.q1c_1).l13_1 && !own) {
    this.m1c_1.vx(c, w, h);
  }
  var behind = !(this.m1c_1.zy_1.y12_1 === 3);
  var front = !(this.m1c_1.zy_1.y12_1 === 2);
  if (!(this.q1c_1 === 4) && behind) {
    this.m1c_1.gz(c, this.u1c_1, this.q1c_1, w, h, t, false);
    if (!front) {
      this.m1c_1.gz(c, this.u1c_1, this.q1c_1, w, h, t, true);
    }
  }
  this.m1c_1.b1c(c, this.q1c_1, w, h, t, ev);
  if (!(this.q1c_1 === 4) && front) {
    if (!behind) {
      this.m1c_1.gz(c, this.u1c_1, this.q1c_1, w, h, t, false);
    }
    this.m1c_1.gz(c, this.u1c_1, this.q1c_1, w, h, t, true);
  }
  var tmp_6;
  if (this.u1c_1 === 1) {
    var tmp0_safe_receiver = this.m1c_1.xy_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.m13_1;
    tmp_6 = (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) >= 3;
  } else {
    tmp_6 = false;
  }
  var wet = tmp_6;
  var tmp_7;
  if (!((this.v1c_1 & 2) === 0) && !(this.q1c_1 === 5) && !(this.q1c_1 === 2) && !(this.q1c_1 === 4) && !(this.q1c_1 === 21) && !wet) {
    var containsArg = this.u1c_1;
    tmp_7 = !(2 <= containsArg ? containsArg <= 8 : false);
  } else {
    tmp_7 = false;
  }
  if (tmp_7) {
    this.m1c_1.c1c(c, w, h, t);
  }
  c.bm();
  fill_0(this.m1c_1.ml_1, 1.0);
  this.n1c_1.r11_1 = this.o1c_1 ? coerceAtMost(1.15, 1.0) : 0.8 + 0.2 * speed;
  this.n1c_1.s11_1 = this.a1d_1;
  this.p1d_1.e3();
  var inductionVariable = 0;
  if (inductionVariable < 7)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      this.o1d_1[i].b1h();
    }
     while (inductionVariable < 7);
  var fit = this.q1d() ? coerceIn(this.i1d_1 / 2520.0, 0.7, 1.0) : 1.0;
  var tmp_8;
  if (this.q1d()) {
    // Inline function 'kotlin.math.max' call
    tmp_8 = 40.0 * Math.max(fit, 0.85);
  } else {
    tmp_8 = 35.0;
  }
  var sz = tmp_8;
  var y = this.q1d() ? this.i1d_1 * 0.09 : 60.0;
  if (this.o1c_1)
    y = y + 50.0;
  if (this.b1d_1) {
    var tmp_9 = y;
    var tmp6 = y;
    // Inline function 'com.cak3d.nightglow.Painter.part' call
    var half = this.h1d_1 * 0.4;
    var s_0 = this.m1d_1[0];
    var k = s_0[2] * fit;
    var x0 = this.h1d_1 / 2 + s_0[0] * this.h1d_1;
    var y0 = tmp6 + s_0[1] * this.i1d_1;
    c.wl();
    c.xl(x0, y0);
    c.yl(k, k);
    var hh = this.n1c_1.a12(c, 0.0, 0.0, this.h1d_1, this.q1d(), this.e1d_1, this.f1d_1);
    c.bm();
    this.o1d_1[0].sr(x0 - half * k, y0, x0 + half * k, y0 + hh * k);
    y = tmp_9 + hh * fit;
  }
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!this.x1c_1.o()) {
    var tmp_10 = y;
    // Inline function 'com.cak3d.nightglow.Painter.part' call
    var y_0 = y;
    var s_1 = this.m1d_1[1];
    var k_0 = s_1[2] * 1.0;
    var x0_0 = this.h1d_1 / 2 + s_1[0] * this.h1d_1;
    var y0_0 = y_0 + s_1[1] * this.i1d_1;
    c.wl();
    c.xl(x0_0, y0_0);
    c.yl(k_0, k_0);
    var hh_0 = this.n1c_1.d12(c, 0.0, 0.0, this.x1c_1, sz, this.f1d_1, this.h1d_1 * 0.8) + 12;
    c.bm();
    this.o1d_1[1].sr(x0_0 - 300.0 * k_0, y0_0, x0_0 + 300.0 * k_0, y0_0 + hh_0 * k_0);
    y = tmp_10 + hh_0 * 1.0;
  }
  var tmp_11;
  var tmp_12;
  if (this.c1d_1) {
    // Inline function 'kotlin.collections.isNotEmpty' call
    tmp_12 = !this.m1c_1.bb_1.o();
  } else {
    tmp_12 = false;
  }
  if (tmp_12) {
    tmp_11 = !(this.q1c_1 === 18);
  } else {
    tmp_11 = false;
  }
  if (tmp_11) {
    var tmp_13 = y;
    // Inline function 'com.cak3d.nightglow.Painter.part' call
    var y_1 = y + 24;
    var s_2 = this.m1d_1[2];
    var k_1 = s_2[2] * 1.0;
    var x0_1 = this.h1d_1 / 2 + s_2[0] * this.h1d_1;
    var y0_1 = y_1 + s_2[1] * this.i1d_1;
    c.wl();
    c.xl(x0_1, y0_1);
    c.yl(k_1, k_1);
    var hh_1 = this.n1c_1.e12(c, 0.0, 0.0, sz * 1.05, this.m1c_1.bb_1);
    c.bm();
    this.o1d_1[2].sr(x0_1 - 230.0 * k_1, y0_1, x0_1 + 230.0 * k_1, y0_1 + hh_1 * k_1);
    y = tmp_13 + (24 + hh_1 * 1.0);
  }
  var tr = Phone_instance.hx_1;
  if (this.d1d_1 && !(tr == null)) {
    var tmp_14 = y;
    // Inline function 'com.cak3d.nightglow.Painter.part' call
    var y_2 = y + 20;
    var s_3 = this.m1d_1[4];
    var k_2 = s_3[2] * 1.0;
    var x0_2 = this.h1d_1 / 2 + s_3[0] * this.h1d_1;
    var y0_2 = y_2 + s_3[1] * this.i1d_1;
    c.wl();
    c.xl(x0_2, y0_2);
    c.yl(k_2, k_2);
    var hh_2 = this.n1c_1.f12(c, 0.0, 0.0, sz, tr, Painter$draw$lambda(this, sz));
    c.bm();
    this.o1d_1[4].sr(x0_2 - 300.0 * k_2, y0_2, x0_2 + 300.0 * k_2, y0_2 + hh_2 * k_2);
    y = tmp_14 + (20 + hh_2 * 1.0);
  }
  // Inline function 'kotlin.text.isNotBlank' call
  var this_3 = this.y1c_1;
  if (!isBlank(this_3)) {
    var tmp_15 = y;
    // Inline function 'com.cak3d.nightglow.Painter.part' call
    var y_3 = y + 6;
    var s_4 = this.m1d_1[5];
    var k_3 = s_4[2] * 1.0;
    var x0_3 = this.h1d_1 / 2 + s_4[0] * this.h1d_1;
    var y0_3 = y_3 + s_4[1] * this.i1d_1;
    c.wl();
    c.xl(x0_3, y0_3);
    c.yl(k_3, k_3);
    var hh_3 = this.n1c_1.c12(c, 0.0, 0.0, take(lines(this.y1c_1), 4), sz, this.f1d_1, this.h1d_1 * 0.8, this.n1c_1.z11()) + 12;
    c.bm();
    this.o1d_1[5].sr(x0_3 - 300.0 * k_3, y0_3, x0_3 + 300.0 * k_3, y0_3 + hh_3 * k_3);
    y = tmp_15 + hh_3 * 1.0;
  }
  this.m1c_1.ol_1.b1h();
  // Inline function 'kotlin.intArrayOf' call
  var indexedObject = new Int32Array([1, 2, 4, 5]);
  var inductionVariable_0 = 0;
  var last = indexedObject.length;
  while (inductionVariable_0 < last) {
    var i_0 = indexedObject[inductionVariable_0];
    inductionVariable_0 = inductionVariable_0 + 1 | 0;
    if (!this.o1d_1[i_0].d1h()) {
      this.m1c_1.ol_1.c1h(this.o1d_1[i_0]);
    }
  }
  // Inline function 'kotlin.let' call
  var k_4 = squeeze(this);
  // Inline function 'kotlin.apply' call
  var this_4 = this.m1c_1.ol_1;
  this_4.or_1 = this_4.or_1 / k_4;
  this_4.pr_1 = this_4.pr_1 / k_4;
  this_4.qr_1 = this_4.qr_1 / k_4;
  this_4.rr_1 = this_4.rr_1 / k_4;
  var tmp0_safe_receiver_0 = this.s1c_1;
  if (tmp0_safe_receiver_0 == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    var bw = 280.0;
    var bh = bw * tmp0_safe_receiver_0.w13_1 / tmp0_safe_receiver_0.v13_1;
    var tmp6_0 = this.i1d_1 * 0.52;
    // Inline function 'com.cak3d.nightglow.Painter.part' call
    var half_0 = bw / 2;
    var s_5 = this.m1d_1[6];
    var k_5 = s_5[2] * 1.0;
    var x0_4 = this.h1d_1 / 2 + s_5[0] * this.h1d_1;
    var y0_4 = tmp6_0 + s_5[1] * this.i1d_1;
    c.wl();
    c.xl(x0_4, y0_4);
    c.yl(k_5, k_5);
    c.ir(tmp0_safe_receiver_0, null, new RectF(-bw / 2, 0.0, bw / 2, bh), this.m1c_1.d1c(this.o1c_1 ? 1.0 : 0.8));
    var hh_4 = bh;
    c.bm();
    this.o1d_1[6].sr(x0_4 - half_0 * k_5, y0_4, x0_4 + half_0 * k_5, y0_4 + hh_4 * k_5);
  }
  var tmp_16;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!this.z1c_1.o()) {
    tmp_16 = !this.o1c_1;
  } else {
    tmp_16 = false;
  }
  if (tmp_16) {
    var q = this.q1d() ? 104.0 : 84.0;
    var tmp0_0 = q * 1.55;
    // Inline function 'kotlin.math.min' call
    var b_0 = this.h1d_1 * 0.9 / this.z1c_1.j();
    var gap = Math.min(tmp0_0, b_0);
    var tmp6_1 = this.i1d_1 - q - (this.q1d() ? 90 : 34);
    // Inline function 'com.cak3d.nightglow.Painter.part' call
    var half_1 = gap * this.z1c_1.j() / 2;
    var s_6 = this.m1d_1[3];
    var k_6 = s_6[2] * 1.0;
    var x0_5 = this.h1d_1 / 2 + s_6[0] * this.h1d_1;
    var y0_5 = tmp6_1 + s_6[1] * this.i1d_1;
    c.wl();
    c.xl(x0_5, y0_5);
    c.yl(k_6, k_6);
    var iterator = this.z1c_1.g();
    var index = 0;
    while (iterator.h()) {
      var i_1 = index;
      index = index + 1 | 0;
      var id = iterator.i();
      var bx = (i_1 - (this.z1c_1.j() - 1 | 0) / 2.0) * gap;
      var tmp0_safe_receiver_1 = Phone_instance.e1h(this.j1c_1, id);
      if (tmp0_safe_receiver_1 == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        c.ir(tmp0_safe_receiver_1, null, new RectF(bx - q / 2, 0.0, bx + q / 2, q), this.m1c_1.d1c(0.72));
      }
      this.p1d_1.e(new Button(id, bx, q / 2, q * 0.62, 3));
    }
    var hh_5 = q;
    c.bm();
    this.o1d_1[3].sr(x0_5 - half_1 * k_6, y0_5, x0_5 + half_1 * k_6, y0_5 + hh_5 * k_6);
  }
  c.bm();
};
protoOf(Painter).f1h = function (px) {
  return px / this.j1d_1 - this.k1d_1;
};
protoOf(Painter).g1h = function (py) {
  return py / this.j1d_1 - this.l1d_1;
};
protoOf(Painter).h1h = function (px, py) {
  var x = this.f1h(px);
  var y = this.g1h(py);
  if (Scenes_getInstance().oc_1.n(this.q1c_1).k13_1 === 0)
    return false;
  var tmp0 = until(0, 7);
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.o();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var inductionVariable = tmp0.t_1;
    var last = tmp0.u_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        if (!this.o1d_1[it].d1h() && this.o1d_1[it].ox(x, y)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
       while (!(element === last));
    tmp$ret$0 = false;
  }
  if (tmp$ret$0)
    return false;
  return this.o1c_1 || y > (this.q1d() ? this.i1d_1 * 0.42 : this.i1d_1 * 0.36);
};
protoOf(Painter).i1h = function (act, px, py, t) {
  var s = this.m1d_1[7];
  var k = squeeze(this);
  this.m1c_1.nx(this.q1c_1, act, ((this.f1h(px) - s[0] * this.h1d_1 - this.h1d_1 / 2) / s[2] + this.h1d_1 / 2) / k, ((this.g1h(py) - s[1] * this.i1d_1 - this.i1d_1 * 0.7) / s[2] + this.i1d_1 * 0.7) / k, this.h1d_1 / k, this.i1d_1 / k, t);
};
function Bit(x, y, vx, vy, life, size, col) {
  this.j1h_1 = x;
  this.k1h_1 = y;
  this.l1h_1 = vx;
  this.m1h_1 = vy;
  this.n1h_1 = life;
  this.o1h_1 = size;
  this.p1h_1 = col;
}
function Koi(x, y, a, size, base, spot, k) {
  this.q1h_1 = x;
  this.r1h_1 = y;
  this.s1h_1 = a;
  this.t1h_1 = size;
  this.u1h_1 = base;
  this.v1h_1 = spot;
  this.w1h_1 = k;
  this.x1h_1 = 60.0;
}
function Ring(x, y, age) {
  this.y1h_1 = x;
  this.z1h_1 = y;
  this.a1i_1 = age;
}
function fish($this, c, k, t) {
  var x = k.q1h_1;
  var y = k.r1h_1;
  var beat = t * (3.5 + k.x1h_1 * 0.03) + k.w1h_1;
  var s = k.t1h_1;
  var px = new Float32Array(9);
  var py = new Float32Array(9);
  var pa = new Float32Array(9);
  var inductionVariable = 0;
  if (inductionVariable <= 8)
    do {
      var j = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = k.s1h_1;
      // Inline function 'kotlin.math.sin' call
      var x_0 = beat - j * 0.55;
      var an = tmp + Math.sin(x_0) * 0.055 * j;
      px[j] = x;
      py[j] = y;
      pa[j] = an;
      var tmp_0 = x;
      // Inline function 'kotlin.math.cos' call
      x = tmp_0 - Math.cos(an) * 15.0 * s;
      var tmp_1 = y;
      // Inline function 'kotlin.math.sin' call
      y = tmp_1 - Math.sin(an) * 15.0 * s;
    }
     while (inductionVariable <= 8);
  c.wl();
  c.xl(x, y);
  var tmp_2 = Math_instance.b1i(pa[8]);
  // Inline function 'kotlin.math.sin' call
  var x_1 = beat - 5.4;
  var tmp$ret$3 = Math.sin(x_1);
  c.zl(tmp_2 + tmp$ret$3 * 22.0);
  $this.sl($this.zq(k.u1h_1, 0.55));
  $this.rl(c, PlayScenes$fish$lambda(s));
  c.bm();
  c.wl();
  c.xl(px[2], py[2]);
  c.zl(Math_instance.b1i(pa[2]));
  // Inline function 'kotlin.intArrayOf' call
  var indexedObject = new Int32Array([-1, 1]);
  var inductionVariable_0 = 0;
  var last = indexedObject.length;
  while (inductionVariable_0 < last) {
    var d = indexedObject[inductionVariable_0];
    inductionVariable_0 = inductionVariable_0 + 1 | 0;
    $this.rl(c, PlayScenes$fish$lambda_0(s, d, beat));
  }
  c.bm();
  var inductionVariable_1 = 8;
  if (0 <= inductionVariable_1)
    do {
      var j_0 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + -1 | 0;
      $this.sl(((imul_0(j_0, 5) + k.v1h_1 | 0) % 7 | 0) < 3 ? $this.lr(k.v1h_1, 0, 0.1) : $this.lr(k.u1h_1, 0, 0.1));
      c.gl(px[j_0], py[j_0], $this.mb_1[j_0] * s, $this.hl_1);
      if (j_0 > 0) {
        c.gl((px[j_0] + px[j_0 - 1 | 0]) / 2, (py[j_0] + py[j_0 - 1 | 0]) / 2, ($this.mb_1[j_0] + $this.mb_1[j_0 - 1 | 0]) / 2 * s, $this.hl_1);
      }
    }
     while (0 <= inductionVariable_1);
  $this.sl(-16251126);
  // Inline function 'kotlin.intArrayOf' call
  var indexedObject_0 = new Int32Array([-1, 1]);
  var inductionVariable_2 = 0;
  var last_0 = indexedObject_0.length;
  while (inductionVariable_2 < last_0) {
    var d_0 = indexedObject_0[inductionVariable_2];
    inductionVariable_2 = inductionVariable_2 + 1 | 0;
    var tmp_3 = px[0];
    // Inline function 'kotlin.math.cos' call
    var x_2 = k.s1h_1 + d_0 * 1.0;
    var tmp_4 = tmp_3 + Math.cos(x_2) * 12 * s;
    var tmp_5 = py[0];
    // Inline function 'kotlin.math.sin' call
    var x_3 = k.s1h_1 + d_0 * 1.0;
    var tmp$ret$7 = Math.sin(x_3);
    c.gl(tmp_4, tmp_5 + tmp$ret$7 * 12 * s, 3.0 * s, $this.hl_1);
  }
}
function koiTap($this, x, y) {
  $this.kb_1.e(new Ring(x, y, 0.0));
  if ($this.lb_1.j() < 12) {
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 3)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.lb_1.e(new PointF(x + $this.hb_1.l12() * 50 - 25, y + $this.hb_1.l12() * 50 - 25));
      }
       while (inductionVariable < 3);
  }
}
function Bub(x, y, r, k, col) {
  this.c1i_1 = x;
  this.d1i_1 = y;
  this.e1i_1 = r;
  this.f1i_1 = k;
  this.g1i_1 = col;
}
function bubbleTouch($this, act, x, y) {
  var tmp0 = $this.nb_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.lastOrNull' call
    var iterator = tmp0.a1(tmp0.j());
    while (iterator.j2()) {
      var element = iterator.k2();
      var tmp0_0 = element.c1i_1 - x;
      // Inline function 'kotlin.math.hypot' call
      var y_0 = element.d1i_1 - y;
      if (hypot(tmp0_0, y_0) < element.e1i_1 + 18) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  var hit = tmp$ret$0;
  if (!(hit == null) && act === 0) {
    $this.nb_1.d3(hit);
    $this.pb_1 = $this.pb_1 + 1 | 0;
    $this.zx(hit.c1i_1, hit.d1i_1, 16, 230.0, 4.5, new Int32Array([hit.g1i_1, 14214896]));
  } else {
    var tmp;
    if (act === 1 && $this.nb_1.j() < 34) {
      var tmp0_1 = x - $this.rb_1;
      // Inline function 'kotlin.math.hypot' call
      var y_1 = y - $this.sb_1;
      tmp = hypot(tmp0_1, y_1) > 70;
    } else {
      tmp = false;
    }
    if (tmp) {
      $this.nb_1.e(new Bub(x, y, 16.0 + $this.hb_1.l12() * 34, $this.hb_1.l12() * 6.2831855, $this.qb_1[$this.hb_1.r12(4)]));
      $this.rb_1 = x;
      $this.sb_1 = y;
    }
  }
  if (act === 0) {
    $this.rb_1 = x;
    $this.sb_1 = y;
  }
}
function Star(x, y, join, age) {
  this.h1i_1 = x;
  this.i1i_1 = y;
  this.j1i_1 = join;
  this.k1i_1 = age;
}
function starTap($this, x, y, w, h, t) {
  var tmp0_safe_receiver = lastOrNull($this.tb_1);
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    var tmp0 = tmp0_safe_receiver.h1i_1 * w - x;
    // Inline function 'kotlin.math.hypot' call
    var y_0 = tmp0_safe_receiver.i1i_1 * h - y;
    tmp = hypot(tmp0, y_0);
  }
  var tmp1_elvis_lhs = tmp;
  var near = tmp1_elvis_lhs == null ? 9999.0 : tmp1_elvis_lhs;
  if (near < 40)
    $this.tb_1.d2($this.tb_1.j() - 1 | 0);
  else {
    $this.tb_1.e(new Star(x / w, y / h, t - $this.ub_1 < 4.0, 0.0));
    $this.ub_1 = t;
    if ($this.tb_1.j() > 60) {
      $this.tb_1.d2(0);
    }
    $this.zx(x, y, 9, 130.0, 3.0, new Int32Array([11846911, 14870783]));
  }
  var tmp2_safe_receiver = $this.gb_1;
  if (tmp2_safe_receiver == null)
    null;
  else {
    tmp2_safe_receiver(joinToString_0($this.tb_1, ';', VOID, VOID, VOID, VOID, PlayScenes$starTap$lambda));
  }
}
function catTouch($this, act, x, y) {
  $this.yb_1 = !(act === 2);
  $this.vb_1 = x;
  $this.wb_1 = y;
  $this.bc_1 = $this.cc_1;
  var tmp;
  var tmp_0;
  // Inline function 'kotlin.math.abs' call
  var x_0 = x - $this.zb_1;
  if (Math.abs(x_0) < 220) {
    tmp_0 = y > $this.ac_1 - 160;
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = y < $this.ac_1 + 420;
  } else {
    tmp = false;
  }
  if (tmp) {
    var tmp_1 = $this;
    // Inline function 'kotlin.math.min' call
    var b = $this.xb_1 + (act === 0 ? 0.5 : 0.05);
    tmp_1.xb_1 = Math.min(1.2, b);
  }
}
function Lamp(pkg, x, y, item, rise) {
  this.l1i_1 = pkg;
  this.m1i_1 = x;
  this.n1i_1 = y;
  this.o1i_1 = item;
  this.p1i_1 = rise;
}
function lamp($this, c, x, y, s, t, n) {
  // Inline function 'kotlin.math.sin' call
  var x_0 = t * 3.1 + x * 0.01;
  var tmp = 0.82 + 0.1 * Math.sin(x_0);
  // Inline function 'kotlin.math.sin' call
  var x_1 = t * 7.3 + x;
  var f = tmp + 0.06 * Math.sin(x_1);
  $this.cr(c, x, y, 170 * s, 14715460, 0.3 * f);
  $this.sl(-1);
  $this.hl_1.pk_1 = $this.ar(x, y + 40 * s, 120 * s, $this.lr(3806216, 13666888, f), -10869742, TileMode_CLAMP_getInstance());
  $this.rl(c, PlayScenes$lamp$lambda(x, s, y));
  $this.hl_1.pk_1 = null;
  $this.ql($this.zq(3806216, 0.7), 2.5 * s);
  var inductionVariable = -1;
  if (inductionVariable <= 1)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      c.gx(x - (26 + imul_0(48, abs_0(k)) | 0) * s, y - 84 * s, x + (26 + imul_0(48, abs_0(k)) | 0) * s, y + 78 * s, k < 0 ? 90.0 : -90.0, k === 0 ? 0.0 : 180.0, false, $this.hl_1);
    }
     while (inductionVariable <= 1);
  $this.sl(-14019056);
  c.jr(x - 50 * s, y - 92 * s, x + 50 * s, y - 80 * s, 5.0, 5.0, $this.hl_1);
  c.jr(x - 52 * s, y + 74 * s, x + 52 * s, y + 88 * s, 5.0, 5.0, $this.hl_1);
  if (!(n == null)) {
    $this.pl_1.wk_1 = new PorterDuffColorFilter($this.x10(-14021114), Mode_SRC_IN_getInstance());
    $this.pl_1.q1i(255);
    c.ir(n.ic_1, null, new RectF(x - 34 * s, y - 40 * s, x + 34 * s, y + 28 * s), $this.pl_1);
    if (n.jc_1 > 1) {
      $this.sl(-15464182);
      c.gl(x + 60 * s, y - 66 * s, 24 * s, $this.hl_1);
      $this.xn(c, n.jc_1 > 99 ? '99' : '' + n.jc_1, x + 60 * s, y - 56 * s, 28 * s, -2056096);
    }
  }
}
function grassy($this, c, w, y, t) {
  $this.ql(-12821946, 3.4);
  var inductionVariable = 0;
  if (inductionVariable < 50)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var d = $this.jl_1.n(i);
      var x = d.er_1 * w;
      var len = 26 + 46 * d.gr_1;
      // Inline function 'kotlin.math.sin' call
      var x_0 = t * 1.1 + x * 0.01;
      var b = Math.sin(x_0) * 7;
      $this.rl(c, PlayScenes$grassy$lambda(x, y, d, b, len));
    }
     while (inductionVariable < 50);
}
function Marble(x, y, vx, vy, r, col, spin) {
  this.r1i_1 = x;
  this.s1i_1 = y;
  this.t1i_1 = vx;
  this.u1i_1 = vy;
  this.v1i_1 = r;
  this.w1i_1 = col;
  this.x1i_1 = spin;
}
function marbleTap($this, x, y) {
  var tmp0_safe_receiver = $this.fc_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = tmp0_safe_receiver.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp0 = element.r1i_1 - x;
      // Inline function 'kotlin.math.hypot' call
      var y_0 = element.s1i_1 - y;
      var tmp$ret$2 = hypot(tmp0, y_0);
      var d = coerceAtLeast(tmp$ret$2, 30.0);
      if (d < 420) {
        element.t1i_1 = element.t1i_1 + (element.r1i_1 - x) / d * 900;
        element.u1i_1 = element.u1i_1 + ((element.s1i_1 - y) / d * 900 - 200);
      }
    }
  }
}
function stir($this, k) {
  var _iterator__ex2g4s = $this.gc_1.g();
  while (_iterator__ex2g4s.h()) {
    var f = _iterator__ex2g4s.i();
    f.l1h_1 = f.l1h_1 + ($this.hb_1.l12() - 0.5) * 1.9 * k;
    f.m1h_1 = f.m1h_1 - $this.hb_1.l12() * 1.5 * k;
  }
}
function PlayScenes$koiPond$lambda(it) {
  return it.a1i_1 > 1.0;
}
function PlayScenes$koiPond$lambda_0($s) {
  return function ($this$shape) {
    $this$shape.in(0.0, 0.0);
    $this$shape.kn($s * 0.45, -$s * 0.5, 0.0, -$s);
    $this$shape.kn(-$s * 0.45, -$s * 0.5, 0.0, 0.0);
    return Unit_instance;
  };
}
function PlayScenes$fish$lambda($s) {
  return function ($this$shape) {
    $this$shape.in(14 * $s, 0.0);
    $this$shape.kn(-20 * $s, -10 * $s, -48 * $s, -26 * $s);
    $this$shape.kn(-34 * $s, 0.0, -48 * $s, 26 * $s);
    $this$shape.kn(-20 * $s, 10 * $s, 14 * $s, 0.0);
    return Unit_instance;
  };
}
function PlayScenes$fish$lambda_0($s, $d, $beat) {
  return function ($this$shape) {
    $this$shape.in(6.0 * $s, $d * 16.0 * $s);
    var tmp = -6.0 * $s;
    // Inline function 'kotlin.math.sin' call
    var x = $beat * 0.5;
    var tmp$ret$0 = Math.sin(x);
    $this$shape.kn(tmp, $d * (46.0 + 8 * tmp$ret$0) * $s, -34.0 * $s, $d * 44.0 * $s);
    $this$shape.kn(-20.0 * $s, $d * 24.0 * $s, -12.0 * $s, $d * 16.0 * $s);
    $this$shape.ln();
    return Unit_instance;
  };
}
function PlayScenes$starTap$lambda(it) {
  return format_0('%.4f,%.4f,%s', Companion_getInstance_19().l1g_1, [it.h1i_1, it.i1i_1, it.j1i_1 ? '1' : '0']);
}
function PlayScenes$nightCat$lambda($sw) {
  return function ($this$shape) {
    $this$shape.in(120.0, -30.0);
    $this$shape.jn(230.0, -10.0, 250.0 + $sw * 0.4, -120.0, 215.0 + $sw, -200.0);
    return Unit_instance;
  };
}
function nightCat$part(this$0, fur, $c, rim, b) {
  this$0.sl(fur);
  this$0.rl($c, b);
  this$0.ql(rim, 4.0);
  $c.fx(this$0.il_1, this$0.hl_1);
}
function PlayScenes$nightCat$lambda_0($breath) {
  return function ($this$part) {
    $this$part.in(-125.0, 0.0);
    $this$part.jn(-165.0, -140.0, -95.0, -250.0 - $breath, 0.0, -252.0 - $breath);
    $this$part.jn(95.0, -250.0 - $breath, 165.0, -140.0, 125.0, 0.0);
    $this$part.ln();
    return Unit_instance;
  };
}
function PlayScenes$nightCat$lambda_1($d) {
  return function ($this$part) {
    $this$part.y1i($d * 52.0 - 34, -34.0, $d * 52.0 + 34, 4.0, 18.0, 18.0, Direction_CW_getInstance());
    return Unit_instance;
  };
}
function PlayScenes$nightCat$lambda_2($d, $tw) {
  return function ($this$part) {
    $this$part.in($d * 108.0, -330.0);
    $this$part.nn($d * (104.0 + $tw), -446.0);
    $this$part.nn($d * 34.0, -392.0);
    $this$part.ln();
    return Unit_instance;
  };
}
function PlayScenes$nightCat$lambda_3($this$part) {
  $this$part.z1i(-126.0, -404.0, 126.0, -212.0, Direction_CW_getInstance());
  return Unit_instance;
}
function PlayScenes$nightCat$lambda_4($d) {
  return function ($this$shape) {
    $this$shape.in($d * 100.0, -340.0);
    $this$shape.nn($d * 97.0, -424.0);
    $this$shape.nn($d * 44.0, -384.0);
    $this$shape.ln();
    return Unit_instance;
  };
}
function PlayScenes$nightCat$lambda_5($d) {
  return function ($this$shape) {
    $this$shape.in($d * 92.0, -352.0);
    $this$shape.nn($d * 92.0, -412.0);
    $this$shape.nn($d * 56.0, -382.0);
    $this$shape.ln();
    return Unit_instance;
  };
}
function PlayScenes$nightCat$lambda_6($this$shape) {
  $this$shape.in(-10.0, -280.0);
  $this$shape.nn(10.0, -280.0);
  $this$shape.nn(0.0, -268.0);
  $this$shape.ln();
  return Unit_instance;
}
function PlayScenes$nightCat$lambda_7($this$shape) {
  $this$shape.in(-24.0, -258.0);
  $this$shape.kn(-10.0, -246.0, 0.0, -266.0);
  $this$shape.kn(10.0, -246.0, 24.0, -258.0);
  return Unit_instance;
}
function PlayScenes$heart$lambda($x, $y, $s) {
  return function ($this$shape) {
    $this$shape.in($x, $y + $s * 0.8);
    $this$shape.jn($x - $s * 1.5, $y - $s * 0.2, $x - $s * 0.7, $y - $s * 1.1, $x, $y - $s * 0.3);
    $this$shape.jn($x + $s * 0.7, $y - $s * 1.1, $x + $s * 1.5, $y - $s * 0.2, $x, $y + $s * 0.8);
    return Unit_instance;
  };
}
function PlayScenes$lanterns$lambda(this$0) {
  return function (it) {
    return it.n1i_1 < -200 || (it.p1i_1 > 0 && this$0.za_1 === 0.0);
  };
}
function PlayScenes$lamp$lambda($x, $s, $y) {
  return function ($this$shape) {
    $this$shape.in($x - 46 * $s, $y - 84 * $s);
    $this$shape.jn($x - 92 * $s, $y - 40 * $s, $x - 84 * $s, $y + 34 * $s, $x - 48 * $s, $y + 78 * $s);
    $this$shape.nn($x + 48 * $s, $y + 78 * $s);
    $this$shape.jn($x + 84 * $s, $y + 34 * $s, $x + 92 * $s, $y - 40 * $s, $x + 46 * $s, $y - 84 * $s);
    $this$shape.ln();
    return Unit_instance;
  };
}
function PlayScenes$jar$lambda($x, $jw, $b, $jh, $s) {
  return function ($this$shape) {
    $this$shape.in($x - $jw * 0.62, $b - $jh);
    $this$shape.jn($x - $jw * 0.66, $b - $jh * 0.9, $x - $jw, $b - $jh * 0.9, $x - $jw, $b - $jh * 0.74);
    $this$shape.nn($x - $jw, $b - 46 * $s);
    $this$shape.kn($x - $jw, $b, $x - $jw + 46 * $s, $b);
    $this$shape.nn($x + $jw - 46 * $s, $b);
    $this$shape.kn($x + $jw, $b, $x + $jw, $b - 46 * $s);
    $this$shape.nn($x + $jw, $b - $jh * 0.74);
    $this$shape.jn($x + $jw, $b - $jh * 0.9, $x + $jw * 0.66, $b - $jh * 0.9, $x + $jw * 0.62, $b - $jh);
    return Unit_instance;
  };
}
function PlayScenes$grassy$lambda($x, $y, $d, $b, $len) {
  return function ($this$shape) {
    $this$shape.in($x, $y + $d.fr_1 * 40);
    $this$shape.kn($x + $b * 0.3, $y - $len * 0.5, $x + $b, $y - $len + $d.fr_1 * 40);
    return Unit_instance;
  };
}
function PlayScenes$marbles$lambda($b) {
  return function ($this$shape) {
    $this$shape.in($b.r1i_1 - $b.v1i_1 * 0.62, $b.s1i_1);
    $this$shape.jn($b.r1i_1 - $b.v1i_1 * 0.2, $b.s1i_1 - $b.v1i_1 * 0.7, $b.r1i_1 + $b.v1i_1 * 0.2, $b.s1i_1 + $b.v1i_1 * 0.7, $b.r1i_1 + $b.v1i_1 * 0.62, $b.s1i_1);
    return Unit_instance;
  };
}
function PlayScenes$globe$lambda($x, $r, $b) {
  return function ($this$shape) {
    $this$shape.in($x - $r * 0.56, $b);
    $this$shape.nn($x + $r * 0.56, $b);
    $this$shape.nn($x + $r * 0.72, $b + $r * 0.3);
    $this$shape.nn($x - $r * 0.72, $b + $r * 0.3);
    $this$shape.ln();
    return Unit_instance;
  };
}
function PlayScenes$hourglass$lambda($hw, $up) {
  return function ($this$shape) {
    $this$shape.in(-$hw, $up - 4);
    $this$shape.kn(0.0, $up + 34, $hw, $up - 4);
    $this$shape.nn($hw, 0.0);
    $this$shape.nn(-$hw, 0.0);
    $this$shape.ln();
    return Unit_instance;
  };
}
function PlayScenes$hourglass$lambda_0($hw, $down, $hh) {
  return function ($this$shape) {
    $this$shape.in(-$hw, $down + 60);
    $this$shape.kn(-60.0, $down + 34, 0.0, $down - 14);
    $this$shape.kn(60.0, $down + 34, $hw, $down + 60);
    $this$shape.nn($hw, $hh);
    $this$shape.nn(-$hw, $hh);
    $this$shape.ln();
    return Unit_instance;
  };
}
function PlayScenes() {
  LiveScenes.call(this);
  this.za_1 = 0.0;
  this.ab_1 = new Power(80, false);
  this.bb_1 = emptyList();
  this.cb_1 = 0.0;
  this.db_1 = 1.0;
  this.eb_1 = 0.0;
  this.fb_1 = null;
  this.gb_1 = null;
  this.hb_1 = new Random_1(new Long(3, 0));
  this.ib_1 = ArrayList_init_$Create$();
  this.jb_1 = null;
  this.kb_1 = ArrayList_init_$Create$();
  this.lb_1 = ArrayList_init_$Create$();
  var tmp = this;
  // Inline function 'kotlin.floatArrayOf' call
  tmp.mb_1 = new Float32Array([15.0, 21.0, 24.0, 23.0, 20.0, 16.0, 12.0, 8.0, 5.0]);
  this.nb_1 = ArrayList_init_$Create$();
  this.ob_1 = 0.0;
  this.pb_1 = 0;
  var tmp_0 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_0.qb_1 = new Int32Array([8370392, 11832536, 14191796, 9230516]);
  this.rb_1 = 0.0;
  this.sb_1 = 0.0;
  this.tb_1 = ArrayList_init_$Create$();
  this.ub_1 = -99.0;
  this.vb_1 = 0.0;
  this.wb_1 = 0.0;
  this.xb_1 = 0.0;
  this.yb_1 = false;
  this.zb_1 = 540.0;
  this.ac_1 = 2000.0;
  this.bc_1 = -99.0;
  this.cc_1 = 0.0;
  this.dc_1 = ArrayList_init_$Create$();
  this.ec_1 = 0.0;
  this.fc_1 = null;
  var tmp_1 = this;
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(130);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 130)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$6 = new Bit(0.0, 0.9, 0.0, 0.0, 1.0, 1.8 + this.hb_1.l12() * 3.4, 0);
      list.e(tmp$ret$6);
    }
     while (inductionVariable < 130);
  // Inline function 'kotlin.collections.onEach' call
  // Inline function 'kotlin.apply' call
  var _iterator__ex2g4s = list.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var an = this.hb_1.l12() * 3.141592653589793;
    var tmp_2 = element;
    // Inline function 'kotlin.math.cos' call
    tmp_2.j1h_1 = Math.cos(an) * 0.9 * this.hb_1.l12();
    element.k1h_1 = 0.5 + 0.3 * this.hb_1.l12();
  }
  tmp_1.gc_1 = list;
}
protoOf(PlayScenes).bo = function (h) {
  return this.nl_1 >= 0.0 ? h * this.nl_1 : h > 1700 ? h * 0.45 : h * 0.42;
};
protoOf(PlayScenes).zx = function (x, y, n, v, size, cols) {
  if (this.ib_1.j() > 160)
    return Unit_instance;
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < n)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var an = this.hb_1.l12() * 6.2831855;
      var s = v * (0.35 + 0.65 * this.hb_1.l12());
      // Inline function 'kotlin.math.cos' call
      var tmp = Math.cos(an) * s;
      // Inline function 'kotlin.math.sin' call
      var tmp$ret$3 = Math.sin(an);
      this.ib_1.e(new Bit(x, y, tmp, tmp$ret$3 * s, 1.0, size * (0.5 + this.hb_1.l12()), cols[index % cols.length | 0]));
    }
     while (inductionVariable < n);
};
protoOf(PlayScenes).ay = function (c, gravity) {
  var i = this.ib_1.g();
  $l$loop: while (i.h()) {
    var b = i.i();
    b.n1h_1 = b.n1h_1 - this.za_1 * 1.1;
    if (b.n1h_1 <= 0) {
      i.b2();
      continue $l$loop;
    }
    b.m1h_1 = b.m1h_1 + gravity * this.za_1;
    b.j1h_1 = b.j1h_1 + b.l1h_1 * this.za_1;
    b.k1h_1 = b.k1h_1 + b.m1h_1 * this.za_1;
    this.sl(this.zq(b.p1h_1, b.n1h_1));
    c.gl(b.j1h_1, b.k1h_1, b.o1h_1, this.hl_1);
  }
};
protoOf(PlayScenes).by = function (from, to) {
  var d = (to - from) % 6.2831855;
  if (d > 3.141592653589793)
    d = d - 6.2831855;
  if (d < -3.141592653589793)
    d = d + 6.2831855;
  return d;
};
protoOf(PlayScenes).cy = function (c, w, h, t) {
  var y0 = this.bo(h);
  var mid = (y0 + h) / 2;
  var tmp0_elvis_lhs = this.jb_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.collections.mapIndexed' call
    var this_0 = listOf_0([to(13155764, 12866860), to(12872238, 13155764), to(12169390, 3814976), to(13081157, 13081157), to(12866860, 3025458)]);
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var index = 0;
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var i = checkIndexOverflow(_unary__edvuaz);
      var b = item.h8();
      var s = item.i8();
      var tmp$ret$2 = new Koi(w * (0.2 + 0.15 * i), mid + ((i % 3 | 0) - 1 | 0) * 180.0, i * 1.3, 1.0 + (i % 3 | 0) * 0.22, b, s, i * 1.7);
      destination.e(tmp$ret$2);
    }
    // Inline function 'kotlin.also' call
    this.jb_1 = destination;
    tmp = destination;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var all = tmp;
  var inductionVariable = 0;
  if (inductionVariable <= 13)
    do {
      var i_0 = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var d = this.jl_1.n(i_0);
      var x = d.er_1 * w;
      var y = y0 + d.fr_1 * (h - y0);
      // Inline function 'kotlin.math.sin' call
      var x_0 = t * 0.5 + d.hr_1;
      var tmp$ret$5 = Math.sin(x_0);
      this.ql(this.zq(5213334, 0.1 + 0.08 * tmp$ret$5), 2.5);
      var r = 40 + 60 * d.gr_1;
      var tmp_0 = x - r;
      var tmp_1 = y - r * 0.4;
      var tmp_2 = x + r;
      var tmp_3 = y + r * 0.4;
      // Inline function 'kotlin.math.sin' call
      var x_1 = t * 0.3 + d.hr_1;
      var tmp$ret$6 = Math.sin(x_1);
      c.gx(tmp_0, tmp_1, tmp_2, tmp_3, 200.0 + 40 * tmp$ret$6, 90.0, false, this.hl_1);
    }
     while (inductionVariable <= 13);
  removeAll(this.kb_1, PlayScenes$koiPond$lambda);
  var _iterator__ex2g4s_0 = this.kb_1.g();
  while (_iterator__ex2g4s_0.h()) {
    var r_0 = _iterator__ex2g4s_0.i();
    r_0.a1i_1 = r_0.a1i_1 + this.za_1 * 0.45;
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 2)
      do {
        var k = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var q = r_0.a1i_1 - k * 0.13;
        if (q > 0) {
          this.ql(this.zq(9422799, 0.55 * (1 - r_0.a1i_1)), 3.4);
          var s_0 = 300 * q;
          c.tl(r_0.y1h_1 - s_0, r_0.z1h_1 - s_0, r_0.y1h_1 + s_0, r_0.z1h_1 + s_0, this.hl_1);
        }
      }
       while (inductionVariable_0 <= 2);
  }
  var _iterator__ex2g4s_1 = this.lb_1.g();
  while (_iterator__ex2g4s_1.h()) {
    var f = _iterator__ex2g4s_1.i();
    this.sl(-5207472);
    var tmp_4 = f.d1b_1;
    var tmp_5 = f.e1b_1;
    // Inline function 'kotlin.math.sin' call
    var x_2 = t * 3 + f.d1b_1;
    var tmp$ret$7 = Math.sin(x_2);
    c.gl(tmp_4, tmp_5 + tmp$ret$7 * 2, 6.0, this.hl_1);
  }
  var _iterator__ex2g4s_2 = all.g();
  while (_iterator__ex2g4s_2.h()) {
    var k_0 = _iterator__ex2g4s_2.i();
    var tmp0 = this.lb_1;
    var tmp$ret$8;
    $l$block_0: {
      // Inline function 'kotlin.collections.minByOrNull' call
      var iterator = tmp0.g();
      if (!iterator.h()) {
        tmp$ret$8 = null;
        break $l$block_0;
      }
      var minElem = iterator.i();
      if (!iterator.h()) {
        tmp$ret$8 = minElem;
        break $l$block_0;
      }
      var it = minElem;
      var tmp0_0 = it.d1b_1 - k_0.q1h_1;
      // Inline function 'kotlin.math.hypot' call
      var y_0 = it.e1b_1 - k_0.r1h_1;
      var minValue = hypot(tmp0_0, y_0);
      do {
        var e = iterator.i();
        var tmp0_1 = e.d1b_1 - k_0.q1h_1;
        // Inline function 'kotlin.math.hypot' call
        var y_1 = e.e1b_1 - k_0.r1h_1;
        var v = hypot(tmp0_1, y_1);
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.h());
      tmp$ret$8 = minElem;
    }
    var near = tmp$ret$8;
    var tmp_6 = k_0.s1h_1;
    // Inline function 'kotlin.math.sin' call
    var x_3 = t * 0.4 + k_0.w1h_1;
    var to_0 = tmp_6 + Math.sin(x_3) * 0.9;
    // Inline function 'kotlin.math.sin' call
    var x_4 = t * 0.7 + k_0.w1h_1;
    var speed = 62.0 + 14.0 * Math.sin(x_4);
    if (!(near == null)) {
      var tmp0_2 = near.e1b_1 - k_0.r1h_1;
      // Inline function 'kotlin.math.atan2' call
      var x_5 = near.d1b_1 - k_0.q1h_1;
      to_0 = Math.atan2(tmp0_2, x_5);
      speed = 190.0;
      var tmp0_3 = near.d1b_1 - k_0.q1h_1;
      // Inline function 'kotlin.math.hypot' call
      var y_2 = near.e1b_1 - k_0.r1h_1;
      if (hypot(tmp0_3, y_2) < 30.0) {
        this.lb_1.d3(near);
        this.kb_1.e(new Ring(k_0.q1h_1, k_0.r1h_1, 0.25));
      }
    } else if (k_0.q1h_1 < 110 || k_0.q1h_1 > w - 110 || k_0.r1h_1 < y0 + 90 || k_0.r1h_1 > h - 120) {
      var tmp0_4 = mid - k_0.r1h_1;
      // Inline function 'kotlin.math.atan2' call
      var x_6 = w / 2 - k_0.q1h_1;
      to_0 = Math.atan2(tmp0_4, x_6);
    } else {
      var _iterator__ex2g4s_3 = all.g();
      while (_iterator__ex2g4s_3.h()) {
        var o = _iterator__ex2g4s_3.i();
        var tmp_7;
        if (!(o === k_0)) {
          var tmp0_5 = o.q1h_1 - k_0.q1h_1;
          // Inline function 'kotlin.math.hypot' call
          var y_3 = o.r1h_1 - k_0.r1h_1;
          tmp_7 = hypot(tmp0_5, y_3) < 120;
        } else {
          tmp_7 = false;
        }
        if (tmp_7) {
          var tmp0_6 = k_0.r1h_1 - o.r1h_1;
          // Inline function 'kotlin.math.atan2' call
          var x_7 = k_0.q1h_1 - o.q1h_1;
          to_0 = Math.atan2(tmp0_6, x_7);
        }
      }
    }
    var tmp_8 = k_0;
    var tmp_9 = k_0.x1h_1;
    var tmp_10 = speed - k_0.x1h_1;
    // Inline function 'kotlin.math.min' call
    var b_0 = this.za_1 * 2;
    tmp_8.x1h_1 = tmp_9 + tmp_10 * Math.min(1.0, b_0);
    var tmp_11 = k_0;
    var tmp_12 = k_0.s1h_1;
    var tmp_13 = coerceIn(this.by(k_0.s1h_1, to_0), -1.6, 1.6);
    // Inline function 'kotlin.math.min' call
    var b_1 = this.za_1 * 1.6;
    tmp_11.s1h_1 = tmp_12 + tmp_13 * Math.min(1.0, b_1);
    var tmp_14 = k_0;
    var tmp_15 = k_0.q1h_1;
    // Inline function 'kotlin.math.cos' call
    var x_8 = k_0.s1h_1;
    tmp_14.q1h_1 = tmp_15 + Math.cos(x_8) * k_0.x1h_1 * this.za_1;
    var tmp_16 = k_0;
    var tmp_17 = k_0.r1h_1;
    // Inline function 'kotlin.math.sin' call
    var x_9 = k_0.s1h_1;
    tmp_16.r1h_1 = tmp_17 + Math.sin(x_9) * k_0.x1h_1 * this.za_1;
    fish(this, c, k_0, t);
  }
  var inductionVariable_1 = 0;
  if (inductionVariable_1 <= 5)
    do {
      var i_1 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      var d_0 = this.jl_1.n(i_1 + 30 | 0);
      var x_10 = ((i_1 % 2 | 0) === 0 ? 0.02 + 0.13 * d_0.er_1 : 0.85 + 0.13 * d_0.er_1) * w;
      var y_4 = y0 + 60 + (h - y0 - 150) * (i_1 + d_0.fr_1) / 6.5;
      var r_1 = 60.0 + 42.0 * d_0.gr_1;
      c.wl();
      // Inline function 'kotlin.math.sin' call
      var x_11 = t * 0.3 + d_0.hr_1;
      var tmp$ret$24 = Math.sin(x_11);
      c.xl(x_10 + tmp$ret$24 * 6, y_4);
      var tmp_18 = d_0.hr_1 * 57.0;
      // Inline function 'kotlin.math.sin' call
      var x_12 = t * 0.2 + d_0.hr_1;
      var tmp$ret$25 = Math.sin(x_12);
      c.zl(tmp_18 + tmp$ret$25 * 5.0);
      this.sl(-15257569);
      c.gx(-r_1, -r_1, r_1, r_1, 20.0, 320.0, true, this.hl_1);
      this.ql(-12620987, 3.0);
      c.gx(-r_1, -r_1, r_1, r_1, 20.0, 320.0, true, this.hl_1);
      var inductionVariable_2 = 1;
      if (inductionVariable_2 <= 5)
        do {
          var q_0 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          var an = (20.0 + q_0 * 53.0) * 6.2831855 / 360;
          // Inline function 'kotlin.math.cos' call
          var tmp_19 = Math.cos(an) * r_1 * 0.8;
          // Inline function 'kotlin.math.sin' call
          var tmp$ret$27 = Math.sin(an);
          c.dl(0.0, 0.0, tmp_19, tmp$ret$27 * r_1 * 0.8, this.hl_1);
        }
         while (inductionVariable_2 <= 5);
      if ((i_1 % 3 | 0) === 1) {
        var inductionVariable_3 = 0;
        if (inductionVariable_3 <= 1)
          do {
            var ring = inductionVariable_3;
            inductionVariable_3 = inductionVariable_3 + 1 | 0;
            var inductionVariable_4 = 0;
            if (inductionVariable_4 <= 6)
              do {
                var q_1 = inductionVariable_4;
                inductionVariable_4 = inductionVariable_4 + 1 | 0;
                c.wl();
                c.zl(q_1 * 51.4 + ring * 25.0);
                var s_1 = 44.0 - ring * 15.0;
                this.sl(this.lr(11888780, 14267845, ring * 0.6));
                this.rl(c, PlayScenes$koiPond$lambda_0(s_1));
                c.bm();
              }
               while (inductionVariable_4 <= 6);
          }
           while (inductionVariable_3 <= 1);
        this.sl(-3563438);
        c.gl(0.0, 0.0, 9.0, this.hl_1);
      }
      c.bm();
    }
     while (inductionVariable_1 <= 5);
};
protoOf(PlayScenes).dy = function (c, w, h, t) {
  while (this.nb_1.j() < 13) {
    this.nb_1.e(new Bub(this.hb_1.l12() * w, this.nb_1.j() < 9 && t < 25 ? this.bo(h) + this.hb_1.l12() * (h - this.bo(h)) : h + 90, 34.0 + this.hb_1.l12() * 74, this.hb_1.l12() * 6.2831855, this.qb_1[this.hb_1.r12(4)]));
  }
  var y0 = this.bo(h);
  var i = this.nb_1.g();
  $l$loop: while (i.h()) {
    var b = i.i();
    b.d1i_1 = b.d1i_1 - (26.0 + 1900.0 / b.e1i_1) * this.za_1;
    var tmp = b;
    var tmp_0 = b.c1i_1;
    // Inline function 'kotlin.math.sin' call
    var x = t * 0.7 + b.f1i_1;
    tmp.c1i_1 = tmp_0 + Math.sin(x) * 26 * this.za_1;
    var fade = coerceIn((b.d1i_1 - y0 + 40) / 160.0, 0.0, 1.0);
    if (b.d1i_1 < y0 - 40) {
      i.b2();
      continue $l$loop;
    }
    // Inline function 'kotlin.math.sin' call
    var x_0 = t * 2 + b.f1i_1;
    var q = Math.sin(x_0) * 0.03;
    var rx = b.e1i_1 * (1 + q);
    var ry = b.e1i_1 * (1 - q);
    this.sl(-1);
    var tmp_1 = this.hl_1;
    var tmp_2 = b.c1i_1;
    var tmp_3 = b.d1i_1;
    var tmp_4 = b.e1i_1 * 1.02;
    // Inline function 'kotlin.intArrayOf' call
    var tmp_5 = new Int32Array([0, this.zq(b.g1i_1, 0.04 * fade), this.zq(b.g1i_1, 0.42 * fade)]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp$ret$3 = new Float32Array([0.0, 0.7, 1.0]);
    tmp_1.pk_1 = this.y10(tmp_2, tmp_3, tmp_4, tmp_5, tmp$ret$3, TileMode_CLAMP_getInstance());
    c.tl(b.c1i_1 - rx, b.d1i_1 - ry, b.c1i_1 + rx, b.d1i_1 + ry, this.hl_1);
    this.hl_1.pk_1 = null;
    this.ql(this.zq(b.g1i_1, 0.8 * fade), 2.4);
    c.tl(b.c1i_1 - rx, b.d1i_1 - ry, b.c1i_1 + rx, b.d1i_1 + ry, this.hl_1);
    this.ql(this.zq(15135487, 0.75 * fade), b.e1i_1 * 0.07);
    c.gx(b.c1i_1 - rx * 0.74, b.d1i_1 - ry * 0.74, b.c1i_1 + rx * 0.74, b.d1i_1 + ry * 0.74, 200.0, 44.0, false, this.hl_1);
    c.gx(b.c1i_1 - rx * 0.74, b.d1i_1 - ry * 0.74, b.c1i_1 + rx * 0.74, b.d1i_1 + ry * 0.74, 256.0, 6.0, false, this.hl_1);
  }
  this.ay(c, 260.0);
};
protoOf(PlayScenes).ey = function (s) {
  if (this.tb_1.o()) {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = split(s, [';']).g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var v = split(element, [',']);
      if (v.j() === 3) {
        try {
          // Inline function 'kotlin.text.toFloat' call
          var this_0 = v.n(0);
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          var tmp = toDouble(this_0);
          // Inline function 'kotlin.text.toFloat' call
          var this_1 = v.n(1);
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          var tmp$ret$5 = toDouble(this_1);
          this.tb_1.e(new Star(tmp, tmp$ret$5, v.n(2) === '1', 9.0));
        } catch ($p) {
          if ($p instanceof Exception) {
            var _unused_var__etf5q3 = $p;
          } else {
            throw $p;
          }
        }
      }
    }
  }
};
protoOf(PlayScenes).fy = function (c, w, h, t, ev) {
  this.o10(c, w, h, t, 90, 0.92);
  if (this.tb_1.o()) {
    this.xn(c, 'Tap the sky to draw with stars', w / 2, h * 0.66, 34.0, -8616792, w * 0.8);
  }
  var iterator = this.tb_1.g();
  var index = 0;
  while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var s = iterator.i();
    s.k1i_1 = s.k1i_1 + this.za_1;
    if (s.j1i_1 && i > 0) {
      var o = this.tb_1.n(i - 1 | 0);
      // Inline function 'kotlin.math.min' call
      var b = s.k1i_1 * 1.6;
      var q = Math.min(1.0, b);
      this.ql(this.zq(9346016, 0.42), 2.6);
      c.dl(o.h1i_1 * w, o.i1i_1 * h, (o.h1i_1 + (s.h1i_1 - o.h1i_1) * q) * w, (o.i1i_1 + (s.i1i_1 - o.i1i_1) * q) * h, this.hl_1);
    }
  }
  var _iterator__ex2g4s = this.tb_1.g();
  while (_iterator__ex2g4s.h()) {
    var s_0 = _iterator__ex2g4s.i();
    // Inline function 'kotlin.math.sin' call
    var x = t * 1.4 + s_0.h1i_1 * 40;
    var tw = 0.75 + 0.25 * Math.sin(x);
    // Inline function 'kotlin.math.max' call
    var b_0 = 1 - s_0.k1i_1 * 2;
    var pop = 1 + 2.2 * Math.max(0.0, b_0);
    this.cr(c, s_0.h1i_1 * w, s_0.i1i_1 * h, 34.0 * pop, 11846911, 0.55 * tw);
    this.ql(this.zq(14870783, tw), 3.0);
    var r = 10.0 * pop;
    c.dl(s_0.h1i_1 * w - r, s_0.i1i_1 * h, s_0.h1i_1 * w + r, s_0.i1i_1 * h, this.hl_1);
    c.dl(s_0.h1i_1 * w, s_0.i1i_1 * h - r, s_0.h1i_1 * w, s_0.i1i_1 * h + r, this.hl_1);
  }
  this.t10(c, w, h, h - 120.0, 34.0, 0.0047, 1.9, -16777216, 0.35);
  var x_0 = w * 0.3;
  var tmp = h - 120.0;
  // Inline function 'kotlin.math.sin' call
  var x_1 = x_0 * 0.0047 + 1.9;
  var y = tmp + Math.sin(x_1) * 34.0;
  this.sl(-14013636);
  c.jr(x_0 - 15, y - 62, x_0 + 15, y - 8, 14.0, 14.0, this.hl_1);
  c.gl(x_0, y - 76, 15.0, this.hl_1);
  this.ql(-10854784, 5.0);
  c.dl(x_0 + 52, y - 60, x_0 + 38, y + 4, this.hl_1);
  c.dl(x_0 + 52, y - 60, x_0 + 66, y + 4, this.hl_1);
  this.ql(-8616792, 13.0);
  c.dl(x_0 + 26, y - 50, x_0 + 84, y - 88, this.hl_1);
  if (ev >= 0.0) {
    this.rz(c, w, h, ev);
  }
  this.ay(c, 40.0);
};
protoOf(PlayScenes).gy = function (c, w, h, t) {
  this.cc_1 = t;
  this.o10(c, w, h, t, 45, 0.85);
  this.tz(c, w * 0.8, this.bo(h) + 90.0, 58.0, 0.8);
  var s = h > 1700 ? 1.25 : 0.82;
  var x = w * 0.5;
  var y = h - 150.0;
  this.zb_1 = x;
  this.ac_1 = y - 330 * s;
  var hour = Companion_instance_20.zm().n(11);
  var sleepy = (hour >= 23 || hour < 6) && t - this.bc_1 > 25;
  // Inline function 'kotlin.math.sin' call
  var x_0 = t * 0.43;
  var mx = w * (0.5 + 0.38 * Math.sin(x_0));
  var tmp = y - 560 * s;
  var tmp_0 = 130 * s;
  // Inline function 'kotlin.math.sin' call
  var x_1 = t * 0.9;
  var tmp_1 = tmp + tmp_0 * Math.sin(x_1);
  // Inline function 'kotlin.math.sin' call
  var x_2 = t * 7;
  var my = tmp_1 + 14 * Math.sin(x_2);
  if (!this.yb_1) {
    this.vb_1 = mx;
    this.wb_1 = my;
  }
  if (!sleepy) {
    // Inline function 'kotlin.math.sin' call
    var x_3 = t * 16;
    // Inline function 'kotlin.math.abs' call
    var x_4 = Math.sin(x_3);
    var f = Math.abs(x_4) * 15.0 + 4;
    this.cr(c, mx, my, 46.0, 14737546, 0.35);
    this.sl(-4606582);
    c.tl(mx - f, my - 9, mx, my + 7, this.hl_1);
    c.tl(mx, my - 9, mx + f, my + 7, this.hl_1);
  }
  var tmp_2 = this;
  // Inline function 'kotlin.math.max' call
  var b = this.xb_1 - this.za_1 * 0.35;
  tmp_2.xb_1 = Math.max(0.0, b);
  this.sl(-16777216);
  var fur = -16053744;
  var rim = -9804672;
  this.ql(-11646882, 5.0);
  c.dl(0.0, y, w, y, this.hl_1);
  var inductionVariable = 0;
  if (inductionVariable <= 5)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      c.dl(w * (k + 0.5) / 6, y, w * (k + 0.5) / 6, y + 150, this.hl_1);
    }
     while (inductionVariable <= 5);
  c.wl();
  c.xl(x, y);
  c.yl(s, s);
  // Inline function 'kotlin.math.sin' call
  var x_5 = t * (this.xb_1 > 0.1 ? 5.0 : 1.6);
  var breath = Math.sin(x_5) * (this.xb_1 > 0.1 ? 2.2 : 4.0);
  // Inline function 'kotlin.math.sin' call
  var x_6 = t * (sleepy ? 0.5 : 1.3);
  var sw = Math.sin(x_6) * 46.0;
  this.ql(rim, 36.0);
  this.rl(c, PlayScenes$nightCat$lambda(sw));
  this.ql(fur, 29.0);
  c.fx(this.il_1, this.hl_1);
  nightCat$part(this, fur, c, rim, PlayScenes$nightCat$lambda_0(breath));
  // Inline function 'kotlin.intArrayOf' call
  var indexedObject = new Int32Array([-1, 1]);
  var inductionVariable_0 = 0;
  var last = indexedObject.length;
  while (inductionVariable_0 < last) {
    var d = indexedObject[inductionVariable_0];
    inductionVariable_0 = inductionVariable_0 + 1 | 0;
    nightCat$part(this, fur, c, rim, PlayScenes$nightCat$lambda_1(d));
  }
  var lx = coerceIn((this.vb_1 - this.zb_1) / 420.0, -1.0, 1.0);
  var ly = coerceIn((this.wb_1 - this.ac_1) / 420.0, -1.0, 1.0);
  c.xl(lx * 20, -breath + (sleepy ? 46.0 : ly * 12));
  c.am(lx * 7 + (sleepy ? 9.0 : 0.0), 0.0, -280.0);
  // Inline function 'kotlin.intArrayOf' call
  var indexedObject_0 = new Int32Array([-1, 1]);
  var inductionVariable_1 = 0;
  var last_0 = indexedObject_0.length;
  while (inductionVariable_1 < last_0) {
    var d_0 = indexedObject_0[inductionVariable_1];
    inductionVariable_1 = inductionVariable_1 + 1 | 0;
    var tmp_3;
    // Inline function 'kotlin.math.sin' call
    var x_7 = t * 0.8 + d_0;
    if (Math.sin(x_7) > 0.96) {
      tmp_3 = 8.0;
    } else {
      tmp_3 = 0.0;
    }
    var tw = tmp_3;
    nightCat$part(this, fur, c, rim, PlayScenes$nightCat$lambda_2(d_0, tw));
  }
  nightCat$part(this, fur, c, rim, PlayScenes$nightCat$lambda_3);
  // Inline function 'kotlin.intArrayOf' call
  var indexedObject_1 = new Int32Array([-1, 1]);
  var inductionVariable_2 = 0;
  var last_1 = indexedObject_1.length;
  while (inductionVariable_2 < last_1) {
    var d_1 = indexedObject_1[inductionVariable_2];
    inductionVariable_2 = inductionVariable_2 + 1 | 0;
    this.sl(fur);
    this.rl(c, PlayScenes$nightCat$lambda_4(d_1));
    this.sl(-11915456);
    this.rl(c, PlayScenes$nightCat$lambda_5(d_1));
  }
  // Inline function 'kotlin.let' call
  var it = t % 5.3;
  var tmp_4;
  if (it < 0.16) {
    // Inline function 'kotlin.math.abs' call
    var x_8 = it - 0.08;
    tmp_4 = 1 - Math.abs(x_8) / 0.08;
  } else {
    tmp_4 = 0.0;
  }
  var blink = tmp_4;
  var shut = sleepy || this.xb_1 > 0.25 ? 1.0 : blink;
  // Inline function 'kotlin.intArrayOf' call
  var indexedObject_2 = new Int32Array([-1, 1]);
  var inductionVariable_3 = 0;
  var last_2 = indexedObject_2.length;
  while (inductionVariable_3 < last_2) {
    var d_2 = indexedObject_2[inductionVariable_3];
    inductionVariable_3 = inductionVariable_3 + 1 | 0;
    var ex = d_2 * 52.0;
    var ey = -312.0;
    if (shut > 0.85) {
      this.ql(-6568838, 5.0);
      if (this.xb_1 > 0.25) {
        c.gx(ex - 28, ey - 10, ex + 28, ey + 28, 200.0, 140.0, false, this.hl_1);
      } else {
        c.gx(ex - 28, ey - 22, ex + 28, ey + 14, 20.0, 140.0, false, this.hl_1);
      }
    } else {
      this.cr(c, ex, ey, 62.0, 10208378, 0.28);
      this.sl(-6440354);
      c.tl(ex - 31, ey - 27 * (1 - shut), ex + 31, ey + 27 * (1 - shut), this.hl_1);
      this.sl(-16448249);
      var wide = this.yb_1 ? 14.0 : 8.0;
      c.wl();
      c.z13(ex - 31, ey - 27 * (1 - shut), ex + 31, ey + 27 * (1 - shut));
      c.tl(ex + lx * 14 - wide, ey + ly * 9 - 23, ex + lx * 14 + wide, ey + ly * 9 + 23, this.hl_1);
      c.bm();
      this.sl(-2300220);
      c.gl(ex + lx * 14 + 6, ey + ly * 9 - 11, 4.0, this.hl_1);
    }
  }
  this.sl(-5740420);
  this.rl(c, PlayScenes$nightCat$lambda_6);
  this.ql(rim, 3.5);
  this.rl(c, PlayScenes$nightCat$lambda_7);
  this.ql(this.zq(9077916, 0.7), 2.4);
  // Inline function 'kotlin.intArrayOf' call
  var indexedObject_3 = new Int32Array([-1, 1]);
  var inductionVariable_4 = 0;
  var last_3 = indexedObject_3.length;
  while (inductionVariable_4 < last_3) {
    var d_3 = indexedObject_3[inductionVariable_4];
    inductionVariable_4 = inductionVariable_4 + 1 | 0;
    var inductionVariable_5 = -1;
    if (inductionVariable_5 <= 1)
      do {
        var k_0 = inductionVariable_5;
        inductionVariable_5 = inductionVariable_5 + 1 | 0;
        c.dl(d_3 * 62.0, -268.0 + imul_0(k_0, 9), d_3 * 168.0, -272.0 + imul_0(k_0, 24), this.hl_1);
      }
       while (inductionVariable_5 <= 1);
  }
  c.bm();
  if (sleepy) {
    var inductionVariable_6 = 0;
    if (inductionVariable_6 <= 2)
      do {
        var k_1 = inductionVariable_6;
        inductionVariable_6 = inductionVariable_6 + 1 | 0;
        var q = (t * 0.22 + k_1 / 3.0) % 1.0;
        var tmp_5 = x + 150 * s + 60 * q;
        var tmp_6 = y - 400 * s - 190 * q;
        var tmp_7 = 30.0 + 34 * q;
        // Inline function 'kotlin.math.sin' call
        var x_9 = q * 3.141592653589793;
        var tmp$ret$17 = Math.sin(x_9);
        this.xn(c, 'z', tmp_5, tmp_6, tmp_7, this.zq(10133704, tmp$ret$17 * 0.8));
      }
       while (inductionVariable_6 <= 2);
  }
  if (this.xb_1 > 0.25 && this.hb_1.l12() < this.za_1 * 3) {
    this.ib_1.e(new Bit(x + (this.hb_1.l12() - 0.5) * 260 * s, y - 420 * s, 0.0, -90.0, 1.0, 9.0, 13131902));
  }
  var i = this.ib_1.g();
  $l$loop: while (i.h()) {
    var b_0 = i.i();
    b_0.n1h_1 = b_0.n1h_1 - this.za_1 * 0.7;
    if (b_0.n1h_1 <= 0) {
      i.b2();
      continue $l$loop;
    }
    b_0.k1h_1 = b_0.k1h_1 + b_0.m1h_1 * this.za_1;
    var tmp_8 = b_0.j1h_1;
    // Inline function 'kotlin.math.sin' call
    var x_10 = b_0.n1h_1 * 9;
    var tmp$ret$18 = Math.sin(x_10);
    this.ww(c, tmp_8 + tmp$ret$18 * 10, b_0.k1h_1, b_0.o1h_1 * 2, this.zq(b_0.p1h_1, b_0.n1h_1));
  }
};
protoOf(PlayScenes).ww = function (c, x, y, s, col) {
  this.sl(col);
  this.rl(c, PlayScenes$heart$lambda(x, y, s));
};
protoOf(PlayScenes).hy = function (c, w, h, t) {
  this.o10(c, w, h, t, 50, 0.8);
  var y0 = this.bo(h) + 130;
  var shown = take(this.bb_1, 9);
  var cols = shown.j() <= 4 ? 2 : 3;
  var _iterator__ex2g4s = this.dc_1.g();
  while (_iterator__ex2g4s.h()) {
    var l = _iterator__ex2g4s.i();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.none' call
      var tmp;
      if (isInterface(shown, Collection)) {
        tmp = shown.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = shown.g();
      while (_iterator__ex2g4s_0.h()) {
        var element = _iterator__ex2g4s_0.i();
        if (element.hc_1 === l.l1i_1) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    if (tmp$ret$0) {
      l.p1i_1 = l.p1i_1 + this.za_1;
    }
  }
  removeAll(this.dc_1, PlayScenes$lanterns$lambda(this));
  var iterator = shown.g();
  var index = 0;
  while (iterator.h()) {
    var i = index;
    index = index + 1 | 0;
    var n = iterator.i();
    var tmp0 = this.dc_1;
    var tmp$ret$2;
    $l$block_1: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_1 = tmp0.g();
      while (_iterator__ex2g4s_1.h()) {
        var element_0 = _iterator__ex2g4s_1.i();
        if (element_0.l1i_1 === n.hc_1 && element_0.p1i_1 === 0.0) {
          tmp$ret$2 = element_0;
          break $l$block_1;
        }
      }
      tmp$ret$2 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$2;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new Lamp(n.hc_1, w * this.hb_1.l12(), h + 150, n, 0.0);
      this.dc_1.e(this_0);
      if (this.za_1 === 0.0)
        this_0.n1i_1 = 0.0;
      tmp_0 = this_0;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var l_0 = tmp_0;
    l_0.o1i_1 = n;
    var row = i / cols | 0;
    // Inline function 'kotlin.math.min' call
    var b = shown.j() - imul_0(row, cols) | 0;
    var inRow = Math.min(cols, b);
    var tx = w * ((i % cols | 0) + 1.0) / (inRow + 1.0);
    var ty = y0 + row * (h > 1700 ? 300.0 : 200.0) + (i % 2 | 0) * 50.0;
    if (l_0.n1i_1 === 0.0) {
      l_0.m1i_1 = tx;
      l_0.n1i_1 = ty;
    }
    // Inline function 'kotlin.math.exp' call
    var x = -this.za_1 * 1.1;
    var k = 1 - Math.exp(x);
    l_0.m1i_1 = l_0.m1i_1 + (tx - l_0.m1i_1) * k;
    l_0.n1i_1 = l_0.n1i_1 + (ty - l_0.n1i_1) * k;
  }
  var s = h > 1700 ? 1.15 : 0.8;
  var _iterator__ex2g4s_2 = this.dc_1.g();
  while (_iterator__ex2g4s_2.h()) {
    var l_1 = _iterator__ex2g4s_2.i();
    if (l_1.p1i_1 > 0) {
      l_1.n1i_1 = l_1.n1i_1 - this.za_1 * (60 + 160 * l_1.p1i_1);
    }
    var tmp_1 = l_1.m1i_1;
    // Inline function 'kotlin.math.sin' call
    var x_0 = t * 0.5 + (getStringHashCode(l_1.l1i_1) % 7 | 0);
    var tmp_2 = tmp_1 + Math.sin(x_0) * 14;
    var tmp_3 = l_1.n1i_1;
    // Inline function 'kotlin.math.sin' call
    var x_1 = t * 0.8 + (getStringHashCode(l_1.l1i_1) % 5 | 0);
    var tmp$ret$9 = Math.sin(x_1);
    lamp(this, c, tmp_2, tmp_3 + tmp$ret$9 * 10, s, t, l_1.o1i_1);
  }
  if (shown.o()) {
    this.xn(c, 'All caught up', w / 2, h * 0.66, 40.0, -7703448);
  }
  var r = h - 170;
  var inductionVariable = 0;
  if (inductionVariable <= 8)
    do {
      var i_0 = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.math.sin' call
      var x_2 = t * 0.7 + i_0;
      var tmp$ret$10 = Math.sin(x_2);
      this.ql(this.zq(6192282, 0.16 + 0.1 * tmp$ret$10), 3.0);
      var x_3 = (this.jl_1.n(i_0).er_1 * w + t * 9) % w;
      c.dl(x_3 - 70, r + i_0 * 17.0, x_3 + 70, r + i_0 * 17.0, this.hl_1);
    }
     while (inductionVariable <= 8);
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 4)
    do {
      var i_1 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var x_4 = (this.jl_1.n(i_1 + 9 | 0).er_1 * w + t * (7 + i_1 | 0)) % (w + 60) - 30;
      var y = r + 20 + i_1 * 24.0;
      this.cr(c, x_4, y, 34.0, 14719578, 0.5);
      this.sl(-4687292);
      c.jr(x_4 - 9, y - 9, x_4 + 9, y + 4, 4.0, 4.0, this.hl_1);
      this.ql(this.zq(14719578, 0.25), 4.0);
      c.dl(x_4, y + 8, x_4, y + 34, this.hl_1);
    }
     while (inductionVariable_0 <= 4);
};
protoOf(PlayScenes).iy = function (c, w, h, t) {
  this.o10(c, w, h, t, 40, 0.7);
  var tmp = this;
  // Inline function 'kotlin.math.max' call
  var b = this.ec_1 - this.za_1 * 0.4;
  tmp.ec_1 = Math.max(0.0, b);
  var s = h > 1700 ? 1.5 : 0.92;
  var x = w / 2;
  var b_0 = h - (h > 1700 ? 260 : 130);
  var jw = 210 * s;
  var jh = 400 * s;
  var low = this.ab_1.mr_1 <= 20;
  var col = low ? 14182460 : this.ab_1.nr_1 ? 8310922 : 14209114;
  // Inline function 'kotlin.math.roundToInt' call
  var this_0 = this.ab_1.mr_1 * 0.5;
  var tmp$ret$1 = roundToInt(this_0);
  var n = coerceIn_1(tmp$ret$1, 1, 50);
  this.cr(c, x, b_0 - jh * 0.45, 330 * s, col, 0.05 + 0.16 * n / 50.0);
  var inductionVariable = 0;
  if (inductionVariable < n)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var d = this.jl_1.n(i);
      // Inline function 'kotlin.math.sin' call
      var x_0 = t * (0.6 + d.gr_1) + d.hr_1;
      // Inline function 'kotlin.math.max' call
      var b_1 = Math.sin(x_0);
      var on = 0.35 + 0.65 * Math.max(0.0, b_1);
      var k = this.ec_1 * this.ec_1;
      // Inline function 'kotlin.math.sin' call
      var x_1 = t * (0.22 + 0.2 * d.gr_1) + d.hr_1;
      var lx = x + Math.sin(x_1) * 0.78 * jw * 0.82 * (1 + k * 1.9);
      var tmp_0 = b_0 - 30 * s;
      var tmp_1 = jh * 0.82;
      // Inline function 'kotlin.math.sin' call
      var x_2 = t * (0.17 + 0.16 * d.er_1) + d.hr_1 * 3;
      var ly = tmp_0 - tmp_1 * (0.5 + 0.5 * Math.sin(x_2)) * (0.25 + 0.75 * this.ab_1.mr_1 / 100.0) - k * 260 * d.fr_1;
      this.cr(c, lx, ly, (18 + 13 * d.gr_1) * s, col, 0.6 * on);
      this.sl(this.zq(this.lr(col, 16777215, 0.35), on));
      c.gl(lx, ly, 3.6 * s, this.hl_1);
    }
     while (inductionVariable < n);
  if (this.ab_1.nr_1) {
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 5)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var q = (t * 0.16 + i_0 / 6.0) % 1.0;
        var an = i_0 * 1.9;
        // Inline function 'kotlin.math.cos' call
        var fx = x + Math.cos(an) * 460 * s * (1 - q);
        var tmp_2 = b_0 - jh * 1.02;
        var tmp_3 = 250 * s * (1 - q);
        // Inline function 'kotlin.math.sin' call
        // Inline function 'kotlin.math.abs' call
        var x_3 = Math.sin(an);
        var fy = tmp_2 - tmp_3 * Math.abs(x_3);
        var tmp_4 = 24 * s;
        // Inline function 'kotlin.math.sin' call
        var x_4 = q * 3.141592653589793;
        var tmp$ret$9 = Math.sin(x_4);
        this.cr(c, fx, fy, tmp_4, col, 0.7 * tmp$ret$9);
      }
       while (inductionVariable_0 <= 5);
  }
  this.ql(this.zq(10466500, 0.75), 4.5 * s);
  this.rl(c, PlayScenes$jar$lambda(x, jw, b_0, jh, s));
  this.ql(this.zq(13688554, 0.5), 6.0 * s);
  c.dl(x - jw * 0.82, b_0 - jh * 0.68, x - jw * 0.82, b_0 - jh * 0.3, this.hl_1);
  c.wl();
  c.xl(x - jw * 0.62 * this.ec_1, -110 * s * this.ec_1);
  c.am(-34 * this.ec_1, x, b_0 - jh);
  this.sl(-12965344);
  c.jr(x - jw * 0.7, b_0 - jh - 46 * s, x + jw * 0.7, b_0 - jh + 4 * s, 12.0, 12.0, this.hl_1);
  this.ql(-7706552, 3.5 * s);
  c.jr(x - jw * 0.7, b_0 - jh - 46 * s, x + jw * 0.7, b_0 - jh + 4 * s, 12.0, 12.0, this.hl_1);
  c.bm();
  grassy(this, c, w, b_0 + 16 * s, t);
};
protoOf(PlayScenes).jy = function (c, w, h, t) {
  // Inline function 'kotlin.intArrayOf' call
  var cols = new Int32Array([6197208, 14184542, 6209162, 14201950, 10120920, 6209736, 14184102]);
  var y0 = this.bo(h);
  var tmp0_elvis_lhs = this.fc_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var list = ArrayList_init_$Create$_0(15);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 15)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp$ret$5 = new Marble(w * (0.15 + 0.7 * this.hb_1.l12()), y0 + 60 + this.hb_1.l12() * (h - y0 - 200), 0.0, 0.0, 36.0 + this.hb_1.l12() * 40, cols[index % 7 | 0], this.hb_1.l12() * 6);
        list.e(tmp$ret$5);
      }
       while (inductionVariable < 15);
    // Inline function 'kotlin.also' call
    this.fc_1 = list;
    tmp = list;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var all = tmp;
  var steps = 3;
  var q = this.za_1 / steps;
  var m = 26.0;
  if (this.za_1 > 0) {
    // Inline function 'kotlin.repeat' call
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < steps)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var _iterator__ex2g4s = all.g();
        while (_iterator__ex2g4s.h()) {
          var b = _iterator__ex2g4s.i();
          b.t1i_1 = b.t1i_1 + this.cb_1 * 1500 * q;
          b.u1i_1 = b.u1i_1 + this.db_1 * 1500 * q;
          b.t1i_1 = b.t1i_1 * 0.9985;
          b.u1i_1 = b.u1i_1 * 0.9985;
          b.r1i_1 = b.r1i_1 + b.t1i_1 * q;
          b.s1i_1 = b.s1i_1 + b.u1i_1 * q;
          b.x1i_1 = b.x1i_1 + b.t1i_1 * q / b.v1i_1;
          if (b.r1i_1 < m + b.v1i_1) {
            b.r1i_1 = m + b.v1i_1;
            var tmp_0 = b;
            // Inline function 'kotlin.math.abs' call
            var x = b.t1i_1;
            tmp_0.t1i_1 = Math.abs(x) * 0.55;
          }
          if (b.r1i_1 > w - m - b.v1i_1) {
            b.r1i_1 = w - m - b.v1i_1;
            var tmp_1 = b;
            // Inline function 'kotlin.math.abs' call
            var x_0 = b.t1i_1;
            tmp_1.t1i_1 = -Math.abs(x_0) * 0.55;
          }
          if (b.s1i_1 < y0 + b.v1i_1) {
            b.s1i_1 = y0 + b.v1i_1;
            var tmp_2 = b;
            // Inline function 'kotlin.math.abs' call
            var x_1 = b.u1i_1;
            tmp_2.u1i_1 = Math.abs(x_1) * 0.55;
          }
          if (b.s1i_1 > h - 60 - b.v1i_1) {
            b.s1i_1 = h - 60 - b.v1i_1;
            var tmp_3 = b;
            // Inline function 'kotlin.math.abs' call
            var x_2 = b.u1i_1;
            tmp_3.u1i_1 = -Math.abs(x_2) * 0.55;
          }
        }
        var inductionVariable_1 = 0;
        var last = all.j() - 1 | 0;
        if (inductionVariable_1 <= last)
          do {
            var i = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var inductionVariable_2 = i + 1 | 0;
            var last_0 = all.j();
            if (inductionVariable_2 < last_0)
              do {
                var j = inductionVariable_2;
                inductionVariable_2 = inductionVariable_2 + 1 | 0;
                var a1 = all.n(i);
                var b_0 = all.n(j);
                var dx = b_0.r1i_1 - a1.r1i_1;
                var dy = b_0.s1i_1 - a1.s1i_1;
                // Inline function 'kotlin.math.hypot' call
                var d = hypot(dx, dy);
                var need = a1.v1i_1 + b_0.v1i_1;
                if (d < need && d > 0.01) {
                  var nx = dx / d;
                  var ny = dy / d;
                  var push = (need - d) / 2;
                  a1.r1i_1 = a1.r1i_1 - nx * push;
                  a1.s1i_1 = a1.s1i_1 - ny * push;
                  b_0.r1i_1 = b_0.r1i_1 + nx * push;
                  b_0.s1i_1 = b_0.s1i_1 + ny * push;
                  var v = (b_0.t1i_1 - a1.t1i_1) * nx + (b_0.u1i_1 - a1.u1i_1) * ny;
                  if (v < 0) {
                    var k = v * 0.8;
                    a1.t1i_1 = a1.t1i_1 + nx * k;
                    a1.u1i_1 = a1.u1i_1 + ny * k;
                    b_0.t1i_1 = b_0.t1i_1 - nx * k;
                    b_0.u1i_1 = b_0.u1i_1 - ny * k;
                  }
                }
              }
               while (inductionVariable_2 < last_0);
          }
           while (inductionVariable_1 <= last);
      }
       while (inductionVariable_0 < steps);
  }
  this.ql(-11909544, 5.0);
  c.jr(m, y0, w - m, h - 60, 46.0, 46.0, this.hl_1);
  var _iterator__ex2g4s_0 = all.g();
  while (_iterator__ex2g4s_0.h()) {
    var b_1 = _iterator__ex2g4s_0.i();
    this.sl(-1);
    var tmp_4 = this.hl_1;
    var tmp_5 = b_1.r1i_1 - b_1.v1i_1 * 0.3;
    var tmp_6 = b_1.s1i_1 - b_1.v1i_1 * 0.35;
    var tmp_7 = b_1.v1i_1 * 1.5;
    // Inline function 'kotlin.intArrayOf' call
    var tmp_8 = new Int32Array([this.lr(b_1.w1i_1, 16777215, 0.25), this.lr(b_1.w1i_1, 0, 0.45), -16448248]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp$ret$16 = new Float32Array([0.0, 0.45, 1.0]);
    tmp_4.pk_1 = this.y10(tmp_5, tmp_6, tmp_7, tmp_8, tmp$ret$16, TileMode_CLAMP_getInstance());
    c.gl(b_1.r1i_1, b_1.s1i_1, b_1.v1i_1, this.hl_1);
    this.hl_1.pk_1 = null;
    c.wl();
    c.am(b_1.x1i_1 * 57.3, b_1.r1i_1, b_1.s1i_1);
    this.ql(this.zq(this.lr(b_1.w1i_1, 16777215, 0.5), 0.55), b_1.v1i_1 * 0.13);
    this.rl(c, PlayScenes$marbles$lambda(b_1));
    c.bm();
    this.sl(this.zq(16777215, 0.7));
    c.gl(b_1.r1i_1 - b_1.v1i_1 * 0.36, b_1.s1i_1 - b_1.v1i_1 * 0.42, b_1.v1i_1 * 0.1, this.hl_1);
  }
};
protoOf(PlayScenes).ky = function (c, w, h, t, ev) {
  var r = h > 1700 ? 400.0 : 262.0;
  var x = w / 2;
  var y = h > 1700 ? h * 0.69 : h * 0.66;
  if (ev >= 0.0 && ev < 0.04 && this.za_1 > 0) {
    stir(this, 0.5);
  }
  if (this.eb_1 > 0) {
    stir(this, this.eb_1);
    this.eb_1 = 0.0;
  }
  this.cr(c, x, y, r * 1.25, 8364232, 0.15);
  c.wl();
  this.il_1.ex();
  this.il_1.a1j(x, y, r, Direction_CW_getInstance());
  c.q1b(this.il_1);
  var g = y + r * 0.5;
  this.sl(-9469801);
  c.tl(x - r * 1.15, g - 26, x + r * 1.15, g + r, this.hl_1);
  this.sl(-16447732);
  c.tl(x - r * 1.15, g - 20, x + r * 1.15, g + r, this.hl_1);
  var s = r / 330.0;
  c.wl();
  c.xl(x, g + 26 * s);
  c.yl(s, s);
  this.u10(c, -200.0, 0.0, 1.15);
  this.u10(c, 206.0, 6.0, 1.3);
  this.u10(c, 140.0, -6.0, 0.8);
  this.v10(c, -20.0, 0.0, t);
  c.bm();
  var _iterator__ex2g4s = this.gc_1.g();
  while (_iterator__ex2g4s.h()) {
    var f = _iterator__ex2g4s.i();
    if (this.za_1 > 0) {
      var tmp = f;
      var tmp_0 = f.l1h_1;
      var tmp_1 = this.cb_1 * 0.28;
      // Inline function 'kotlin.math.sin' call
      var x_0 = t * 1.3 + f.o1h_1 * 9;
      tmp.l1h_1 = tmp_0 + (tmp_1 + Math.sin(x_0) * 0.1) * this.za_1;
      var tmp_2 = f;
      var tmp_3 = f.m1h_1;
      // Inline function 'kotlin.math.max' call
      var b = this.db_1 * 0.2;
      tmp_2.m1h_1 = tmp_3 + Math.max(0.06, b) * this.za_1;
      // Inline function 'kotlin.math.exp' call
      var x_1 = -this.za_1 * 1.5;
      var drag = Math.exp(x_1);
      f.l1h_1 = f.l1h_1 * drag;
      f.m1h_1 = f.m1h_1 * drag;
      f.j1h_1 = f.j1h_1 + f.l1h_1 * this.za_1 * 3;
      f.k1h_1 = f.k1h_1 + f.m1h_1 * this.za_1 * 3;
      var tmp0 = f.j1h_1;
      // Inline function 'kotlin.math.hypot' call
      var y_0 = f.k1h_1;
      var d = hypot(tmp0, y_0);
      if (d > 0.95) {
        f.j1h_1 = f.j1h_1 * (0.95 / d);
        f.k1h_1 = f.k1h_1 * (0.95 / d);
        f.l1h_1 = f.l1h_1 * -0.3;
        f.m1h_1 = f.m1h_1 * -0.2;
      }
      // Inline function 'kotlin.math.sin' call
      var x_2 = f.j1h_1 * 9;
      var floor = 0.56 + 0.03 * Math.sin(x_2);
      if (f.k1h_1 > floor && this.db_1 > -0.2) {
        f.k1h_1 = floor + f.o1h_1 % 1.0 * 0.1;
        f.l1h_1 = f.l1h_1 * 0.3;
        var tmp_4 = f;
        // Inline function 'kotlin.math.min' call
        var b_0 = f.m1h_1;
        tmp_4.m1h_1 = Math.min(0.0, b_0);
      }
    }
    this.sl(this.zq(13950698, 0.85));
    c.gl(x + f.j1h_1 * r, y + f.k1h_1 * r, f.o1h_1 * s, this.hl_1);
  }
  c.bm();
  this.ql(this.zq(11125984, 0.7), 5.0);
  c.gl(x, y, r, this.hl_1);
  this.ql(this.zq(15134970, 0.55), 11.0 * s);
  c.gx(x - r * 0.86, y - r * 0.86, x + r * 0.86, y + r * 0.86, 196.0, 42.0, false, this.hl_1);
  c.gx(x - r * 0.86, y - r * 0.86, x + r * 0.86, y + r * 0.86, 246.0, 5.0, false, this.hl_1);
  var b_1 = y + r * 0.88;
  this.sl(-13755882);
  this.rl(c, PlayScenes$globe$lambda(x, r, b_1));
  this.ql(-5668788, 5.0);
  c.fx(this.il_1, this.hl_1);
  c.dl(x - r * 0.61, b_1 + r * 0.09, x + r * 0.61, b_1 + r * 0.09, this.hl_1);
};
protoOf(PlayScenes).ly = function (c, w, h, t) {
  var cal = Companion_instance_20.zm();
  var sec = (imul_0(cal.n(12), 60) + cal.n(13) | 0) + cal.n(14) / 1000.0;
  var gone = sec / 3600.0;
  var s = h > 1700 ? 1.32 : 0.78;
  var x = w / 2;
  var y = h > 1700 ? h * 0.7 : h * 0.68;
  var hh = 400.0;
  var hw = 205.0;
  var tmp;
  if (sec < 3.0) {
    var q = sec / 3.0;
    tmp = 180 * (1 - q * q * (3 - 2 * q));
  } else {
    tmp = 0.0;
  }
  var flip = tmp;
  this.o10(c, w, h, t, 30, 0.8);
  this.cr(c, x, y + 190 * s, 330 * s, 14065742, 0.16);
  c.wl();
  c.xl(x, y);
  c.yl(s, s);
  c.zl(flip);
  // Inline function 'kotlin.apply' call
  var this_0 = new Path();
  // Inline function 'kotlin.intArrayOf' call
  var indexedObject = new Int32Array([-1, 1]);
  var inductionVariable = 0;
  var last = indexedObject.length;
  while (inductionVariable < last) {
    var d = indexedObject[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    this_0.in(-hw, d * hh);
    this_0.jn(-hw, d * 150.0, -14.0, d * 80.0, -12.0, 0.0);
    this_0.nn(12.0, 0.0);
    this_0.jn(14.0, d * 80.0, hw, d * 150.0, hw, d * hh);
    this_0.ln();
  }
  var glass = this_0;
  c.wl();
  c.q1b(glass);
  var tmp_0 = -hh + 60;
  var tmp_1 = hh - 78;
  // Inline function 'kotlin.math.pow' call
  var up = tmp_0 + tmp_1 * Math.pow(gone, 0.62);
  var tmp_2 = hh - 110;
  // Inline function 'kotlin.math.pow' call
  var down = hh - tmp_2 * Math.pow(gone, 0.55);
  this.sl(-1);
  this.hl_1.pk_1 = this.z10(0.0, -hh, 0.0, hh, -8760284, -4158400, TileMode_CLAMP_getInstance());
  this.rl(c, PlayScenes$hourglass$lambda(hw, up));
  this.rl(c, PlayScenes$hourglass$lambda_0(hw, down, hh));
  this.hl_1.pk_1 = null;
  if (gone < 0.995) {
    this.ql(-2710442, 6.0);
    c.dl(0.0, -14.0, 0.0, down, this.hl_1);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 15)
      do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var d_0 = this.jl_1.n(i);
        var q_0 = (t * (0.8 + d_0.gr_1 * 0.5) + d_0.er_1) % 1.0;
        this.sl(this.zq(15253626, 0.9));
        c.gl((d_0.fr_1 - 0.5) * 14 * (1 + q_0), q_0 * (down + 10), 3.0, this.hl_1);
        var k = (t * 0.9 + d_0.fr_1) % 1.0;
        this.sl(this.zq(15253626, 0.8 * (1 - k)));
        var tmp_3 = (d_0.er_1 - 0.5) * 190 * k;
        var tmp_4 = down - 8;
        var tmp_5 = 52 * k;
        // Inline function 'kotlin.math.abs' call
        var x_0 = d_0.er_1 - 0.5;
        var tmp_6 = tmp_4 + tmp_5 * Math.abs(x_0) * 2;
        // Inline function 'kotlin.math.sin' call
        var x_1 = k * 3.141592653589793;
        var tmp$ret$6 = Math.sin(x_1);
        c.gl(tmp_3, tmp_6 - 18 * tmp$ret$6, 2.6, this.hl_1);
      }
       while (inductionVariable_0 <= 15);
  }
  var inductionVariable_1 = 16;
  if (inductionVariable_1 <= 45)
    do {
      var i_0 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      var d_1 = this.jl_1.n(i_0);
      // Inline function 'kotlin.math.sin' call
      var x_2 = t * 2 + d_1.hr_1;
      // Inline function 'kotlin.math.max' call
      var b = Math.sin(x_2);
      // Inline function 'kotlin.math.pow' call
      var this_1 = Math.max(0.0, b);
      var on = Math.pow(this_1, 6);
      this.sl(this.zq(16770736, 0.8 * on));
      c.gl((d_1.er_1 - 0.5) * 2 * hw, down + 60 + d_1.fr_1 * (hh - down), 2.8, this.hl_1);
    }
     while (inductionVariable_1 <= 45);
  c.bm();
  this.ql(this.zq(11846864, 0.7), 5.0);
  c.fx(glass, this.hl_1);
  this.ql(this.zq(14740210, 0.4), 8.0);
  // Inline function 'kotlin.intArrayOf' call
  var indexedObject_0 = new Int32Array([-1, 1]);
  var inductionVariable_2 = 0;
  var last_0 = indexedObject_0.length;
  while (inductionVariable_2 < last_0) {
    var d_2 = indexedObject_0[inductionVariable_2];
    inductionVariable_2 = inductionVariable_2 + 1 | 0;
    c.dl(-hw * 0.78, d_2 * 210.0, -hw * 0.82, d_2 * 350.0, this.hl_1);
  }
  // Inline function 'kotlin.intArrayOf' call
  var indexedObject_1 = new Int32Array([-1, 1]);
  var inductionVariable_3 = 0;
  var last_1 = indexedObject_1.length;
  while (inductionVariable_3 < last_1) {
    var d_3 = indexedObject_1[inductionVariable_3];
    inductionVariable_3 = inductionVariable_3 + 1 | 0;
    this.sl(-13755116);
    c.jr(-hw - 36, d_3 * hh - 20, hw + 36, d_3 * hh + 20, 14.0, 14.0, this.hl_1);
    this.ql(-5668788, 4.5);
    c.jr(-hw - 36, d_3 * hh - 20, hw + 36, d_3 * hh + 20, 14.0, 14.0, this.hl_1);
    this.ql(-9547212, 11.0);
    c.dl(d_3 * (hw + 20), -hh + 20, d_3 * (hw + 20), hh - 20, this.hl_1);
  }
  c.bm();
};
protoOf(PlayScenes).nx = function (scene, act, x, y, w, h, t) {
  switch (scene) {
    case 7:
      if (act === 0) {
        koiTap(this, x, y);
      }

      break;
    case 9:
      bubbleTouch(this, act, x, y);
      break;
    case 10:
      if (act === 0) {
        starTap(this, x, y, w, h, t);
      }

      break;
    case 11:
      catTouch(this, act, x, y);
      break;
    case 19:
      if (act === 0)
        this.ec_1 = 1.0;
      break;
    case 20:
      if (act === 0) {
        marbleTap(this, x, y);
      }

      break;
    case 21:
      if (act === 0) {
        stir(this, 1.0);
      }

      break;
    case 18:
      if (act === 0) {
        var tmp0 = this.dc_1;
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s = tmp0.g();
          while (_iterator__ex2g4s.h()) {
            var element = _iterator__ex2g4s.i();
            var tmp;
            var tmp_0;
            if (element.p1i_1 === 0.0) {
              // Inline function 'kotlin.math.abs' call
              var x_0 = element.m1i_1 - x;
              tmp_0 = Math.abs(x_0) < 110;
            } else {
              tmp_0 = false;
            }
            if (tmp_0) {
              // Inline function 'kotlin.math.abs' call
              var x_1 = element.n1i_1 - y;
              tmp = Math.abs(x_1) < 120;
            } else {
              tmp = false;
            }
            if (tmp) {
              tmp$ret$0 = element;
              break $l$block;
            }
          }
          tmp$ret$0 = null;
        }
        var tmp1_safe_receiver = tmp$ret$0;
        if (tmp1_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          var tmp0_safe_receiver = this.fb_1;
          tmp0_safe_receiver == null || tmp0_safe_receiver(tmp1_safe_receiver.l1i_1);
        }
      }

      break;
  }
};
function int($this, k, d) {
  return $this.d1e_1.c1j(k, d);
}
function put($this, k, v) {
  return $this.d1e_1.d1j().f1j(k, v).g1j();
}
function bool($this, k, d) {
  return $this.d1e_1.h1j(k, d);
}
function put_0($this, k, v) {
  return $this.d1e_1.d1j().i1j(k, v).g1j();
}
function str($this, k) {
  var tmp0_elvis_lhs = $this.d1e_1.j1j(k, '');
  return tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
}
function put_1($this, k, v) {
  return $this.d1e_1.d1j().k1j(k, v).g1j();
}
function Power(percent, plugged) {
  this.mr_1 = percent;
  this.nr_1 = plugged;
}
protoOf(Power).toString = function () {
  return 'Power(percent=' + this.mr_1 + ', plugged=' + this.nr_1 + ')';
};
protoOf(Power).hashCode = function () {
  var result = this.mr_1;
  result = imul_0(result, 31) + getBooleanHashCode(this.nr_1) | 0;
  return result;
};
protoOf(Power).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Power))
    return false;
  if (!(this.mr_1 === other.mr_1))
    return false;
  if (!(this.nr_1 === other.nr_1))
    return false;
  return true;
};
function Prefs(ctx, slot) {
  slot = slot === VOID ? 0 : slot;
  this.b1e_1 = ctx;
  this.c1e_1 = slot;
  this.d1e_1 = this.b1e_1.l1j(listOf_0(['aod', 'home', 'inner']).n(this.c1e_1), 0);
  this.e1e_1 = this.c1e_1 === 0;
}
protoOf(Prefs).m1j = function () {
  return int(this, 'moveFor', int(this, 'motion', 0) === 2 ? 0 : 5);
};
protoOf(Prefs).n1j = function () {
  return int(this, 'after', int(this, 'motion', 0) === 1 ? 1 : 0);
};
protoOf(Prefs).o1j = function () {
  return bool(this, 'smooth', false);
};
protoOf(Prefs).t1e = function () {
  return int(this, 'clockColor', 0);
};
protoOf(Prefs).n1e = function () {
  return bool(this, 'showClock', this.e1e_1);
};
protoOf(Prefs).p1j = function () {
  return int(this, 'live', 3);
};
protoOf(Prefs).q1j = function (scene) {
  return int(this, 'live' + scene, -1);
};
protoOf(Prefs).r1j = function (scene, v) {
  return put(this, 'live' + scene, v);
};
protoOf(Prefs).l1e = function (scene) {
  var own = this.q1j(scene);
  return own >= 0 ? own : scene === 6 ? 0 : setOf_0([4, 5, 7]).z(Scenes_getInstance().oc_1.n(scene).h13_1) ? this.p1j() & 1 : Scenes_getInstance().oc_1.n(scene).l13_1 || Scenes_getInstance().oc_1.n(scene).h13_1 === 6 ? this.p1j() : this.p1j() & -3;
};
protoOf(Prefs).p1g = function () {
  return bool(this, 'showDate', this.e1e_1);
};
protoOf(Prefs).s1j = function (v) {
  return put_0(this, 'showBattery', v);
};
protoOf(Prefs).q1g = function () {
  return bool(this, 'showBattery', this.e1e_1);
};
protoOf(Prefs).s1g = function () {
  return bool(this, 'showWeather', this.e1e_1);
};
protoOf(Prefs).u1g = function () {
  return bool(this, 'showAlarm', this.e1e_1);
};
protoOf(Prefs).k1g = function () {
  return bool(this, 'showEvent', false);
};
protoOf(Prefs).p1e = function () {
  return bool(this, 'showMusic', false);
};
protoOf(Prefs).q1e = function () {
  return str(this, 'note');
};
protoOf(Prefs).r1e = function () {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = split(str(this, 'shortcuts'), [',']);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(element) > 0) {
      destination.e(element);
    }
  }
  return destination;
};
protoOf(Prefs).t1j = function () {
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = split(str(this, 'stars'), [',']);
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var tmp0_safe_receiver = toIntOrNull(element);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination.e(tmp0_safe_receiver);
    }
  }
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_0 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_0 = destination.g();
  while (_iterator__ex2g4s_0.h()) {
    var element_0 = _iterator__ex2g4s_0.i();
    if (0 <= element_0 ? element_0 <= (Scenes_getInstance().oc_1.j() - 1 | 0) : false) {
      destination_0.e(element_0);
    }
  }
  return destination_0;
};
protoOf(Prefs).m1f = function () {
  return int(this, 'wxAmount', 100);
};
protoOf(Prefs).n1f = function () {
  return int(this, 'wxSize', 100);
};
protoOf(Prefs).o1f = function () {
  return int(this, 'wxSpeed', 100);
};
protoOf(Prefs).p1f = function () {
  return int(this, 'wxBright', 100);
};
protoOf(Prefs).q1f = function () {
  return int(this, 'wxColor', 0);
};
protoOf(Prefs).r1f = function () {
  return int(this, 'wxWhere', 0);
};
protoOf(Prefs).s1f = function () {
  return bool(this, 'wxIndoors', false);
};
protoOf(Prefs).t1f = function () {
  return int(this, 'wxLand', 0);
};
protoOf(Prefs).k1e = function () {
  return int(this, 'sceneBright', 100);
};
protoOf(Prefs).k1f = function () {
  return int(this, 'moves', 0);
};
protoOf(Prefs).j1f = function () {
  return str(this, 'bubble');
};
protoOf(Prefs).f1e = function (v) {
  return put_1(this, 'sky', v);
};
protoOf(Prefs).x1f = function () {
  return str(this, 'sky');
};
protoOf(Prefs).z1g = function (tall, part) {
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = split(str(this, 'spot' + (tall ? 'C' : 'I') + part), [',']);
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    // Inline function 'kotlin.text.toFloatOrNull' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_safe_receiver = toDoubleOrNull(element);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination.e(tmp0_safe_receiver);
    }
  }
  var s = destination;
  var tmp;
  if (s.j() === 3) {
    tmp = toFloatArray(s);
  } else {
    // Inline function 'kotlin.floatArrayOf' call
    tmp = new Float32Array([0.0, 0.0, 1.0]);
  }
  return tmp;
};
protoOf(Prefs).i1e = function () {
  return this.d1e_1.c1j('clock', 0);
};
protoOf(Prefs).j1e = function () {
  return this.d1e_1.c1j('font', 0);
};
protoOf(Prefs).s1e = function () {
  return this.d1e_1.c1j('theme', 0);
};
protoOf(Prefs).m1e = function () {
  return this.d1e_1.c1j('overlay', 0);
};
protoOf(Prefs).w1f = function () {
  return this.d1e_1.c1j('season', 0);
};
protoOf(Prefs).o1e = function () {
  return this.d1e_1.h1j('icons', false);
};
protoOf(Prefs).u1j = function (v) {
  return this.d1e_1.d1j().f1j('scene', v).g1j();
};
protoOf(Prefs).v1j = function () {
  // Inline function 'kotlin.intArrayOf' call
  var tmp$ret$0 = new Int32Array([-1, 16, 29]);
  return this.d1e_1.c1j('scene', tmp$ret$0[this.c1e_1]);
};
protoOf(Prefs).h1e = function () {
  var containsUpper = Scenes_getInstance().pc_1.j() - 1 | 0;
  var containsArg = this.v1j();
  if (0 <= containsArg ? containsArg <= containsUpper : false)
    return this.v1j();
  var now = Companion_instance_20.zm();
  var mine = this.t1j();
  var hours = imul_0(now.n(6), 24) + now.n(11) | 0;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!mine.o())
    return mine.n(hours % mine.j() | 0);
  if (now.n(2) === 11)
    return 2;
  return listOf_0([0, 1, 3, 5]).n(hours % 4 | 0);
};
protoOf(Prefs).g1f = function () {
  var i = this.b1e_1.w1j(null, new IntentFilter('battery'));
  var tmp1_elvis_lhs = i == null ? null : i.y1j('level', 100);
  var level = tmp1_elvis_lhs == null ? 100 : tmp1_elvis_lhs;
  var tmp3_elvis_lhs = i == null ? null : i.y1j('scale', 100);
  var scale = coerceAtLeast_0(tmp3_elvis_lhs == null ? 100 : tmp3_elvis_lhs, 1);
  var tmp = imul_0(level, 100) / scale | 0;
  var tmp5_elvis_lhs = i == null ? null : i.y1j('plugged', 0);
  return new Power(tmp, !((tmp5_elvis_lhs == null ? 0 : tmp5_elvis_lhs) === 0));
};
function score($this, c, s, w, h) {
  return $this.xn(c, s, w / 2, $this.bo(h) + 34, 32.0, -8751480, w * 0.9, Companion_getInstance_15().un_1);
}
function Mover(x, y) {
  this.z1j_1 = x;
  this.a1k_1 = y;
  this.b1k_1 = this.z1j_1;
  this.c1k_1 = this.a1k_1;
  this.d1k_1 = 0.0;
  this.e1k_1 = 0;
  this.f1k_1 = 0.0;
}
function newMaze($this) {
  var tmp = $this;
  var tmp_0 = 0;
  var tmp_1 = $this.dv_1;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_2 = Array(tmp_1);
  while (tmp_0 < tmp_1) {
    var tmp_3 = tmp_0;
    var tmp_4 = 0;
    var tmp_5 = $this.cv_1;
    var tmp_6 = booleanArray(tmp_5);
    while (tmp_4 < tmp_5) {
      tmp_6[tmp_4] = true;
      tmp_4 = tmp_4 + 1 | 0;
    }
    tmp_2[tmp_3] = tmp_6;
    tmp_0 = tmp_0 + 1 | 0;
  }
  tmp.ev_1 = tmp_2;
  var st = ArrayList_init_$Create$();
  st.e(new Point(1, 1));
  $this.ev_1[1][1] = false;
  $l$loop_0: while (true) {
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!!st.o()) {
      break $l$loop_0;
    }
    var q = last(st);
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = numberRangeToNumber(0, 3);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable = tmp0.t_1;
    var last_0 = tmp0.u_1;
    if (inductionVariable <= last_0)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        var x = q.g1k_1 + imul_0($this.ov_1[it], 2) | 0;
        var y = q.h1k_1 + imul_0($this.pv_1[it], 2) | 0;
        if ((1 <= x ? x < ($this.cv_1 - 1 | 0) : false) && (1 <= y ? y < ($this.dv_1 - 1 | 0) : false) && $this.ev_1[y][x]) {
          destination.e(element);
        }
      }
       while (!(element === last_0));
    var o = destination;
    if (o.o()) {
      st.d2(st.j() - 1 | 0);
      continue $l$loop_0;
    }
    var d = o.n($this.hb_1.r12(o.j()));
    $this.ev_1[q.h1k_1 + $this.pv_1[d] | 0][q.g1k_1 + $this.ov_1[d] | 0] = false;
    $this.ev_1[q.h1k_1 + imul_0($this.pv_1[d], 2) | 0][q.g1k_1 + imul_0($this.ov_1[d], 2) | 0] = false;
    st.e(new Point(q.g1k_1 + imul_0($this.ov_1[d], 2) | 0, q.h1k_1 + imul_0($this.pv_1[d], 2) | 0));
  }
  var progression = step(until(1, $this.dv_1 - 1 | 0), 2);
  var inductionVariable_0 = progression.t_1;
  var last_1 = progression.u_1;
  var step_0 = progression.v_1;
  if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
    do {
      var y_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + step_0 | 0;
      var progression_0 = step(until(1, $this.cv_1 - 1 | 0), 2);
      var inductionVariable_1 = progression_0.t_1;
      var last_2 = progression_0.u_1;
      var step_1 = progression_0.v_1;
      if (step_1 > 0 && inductionVariable_1 <= last_2 || (step_1 < 0 && last_2 <= inductionVariable_1))
        do {
          var x_0 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + step_1 | 0;
          // Inline function 'kotlin.collections.filter' call
          var tmp0_0 = numberRangeToNumber(0, 3);
          // Inline function 'kotlin.collections.filterTo' call
          var destination_0 = ArrayList_init_$Create$();
          var inductionVariable_2 = tmp0_0.t_1;
          var last_3 = tmp0_0.u_1;
          if (inductionVariable_2 <= last_3)
            do {
              var element_0 = inductionVariable_2;
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              var it_0 = element_0;
              if ($this.ev_1[y_0 + $this.pv_1[it_0] | 0][x_0 + $this.ov_1[it_0] | 0]) {
                destination_0.e(element_0);
              }
            }
             while (!(element_0 === last_3));
          var shut = destination_0;
          if (shut.j() === 3) {
            // Inline function 'kotlin.collections.filter' call
            // Inline function 'kotlin.collections.filterTo' call
            var destination_1 = ArrayList_init_$Create$();
            var _iterator__ex2g4s = shut.g();
            while (_iterator__ex2g4s.h()) {
              var element_1 = _iterator__ex2g4s.i();
              var tmp_7;
              var containsUpper = $this.cv_1 - 1 | 0;
              var containsArg = x_0 + $this.ov_1[element_1] | 0;
              if (1 <= containsArg ? containsArg < containsUpper : false) {
                var containsUpper_0 = $this.dv_1 - 1 | 0;
                var containsArg_0 = y_0 + $this.pv_1[element_1] | 0;
                tmp_7 = 1 <= containsArg_0 ? containsArg_0 < containsUpper_0 : false;
              } else {
                tmp_7 = false;
              }
              if (tmp_7) {
                destination_1.e(element_1);
              }
            }
            // Inline function 'kotlin.let' call
            // Inline function 'kotlin.collections.isNotEmpty' call
            if (!destination_1.o()) {
              var d_0 = destination_1.n($this.hb_1.r12(destination_1.j()));
              $this.ev_1[y_0 + $this.pv_1[d_0] | 0][x_0 + $this.ov_1[d_0] | 0] = false;
            }
          }
        }
         while (!(x_0 === last_2));
    }
     while (!(y_0 === last_1));
  var tmp_8 = $this;
  var tmp_9 = 0;
  var tmp_10 = $this.dv_1;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_11 = Array(tmp_10);
  while (tmp_9 < tmp_10) {
    var tmp_12 = tmp_9;
    var tmp_13 = 0;
    var tmp_14 = $this.cv_1;
    var tmp_15 = booleanArray(tmp_14);
    while (tmp_13 < tmp_14) {
      var tmp_16 = tmp_13;
      tmp_15[tmp_16] = !$this.ev_1[tmp_12][tmp_16];
      tmp_13 = tmp_13 + 1 | 0;
    }
    tmp_11[tmp_12] = tmp_15;
    tmp_9 = tmp_9 + 1 | 0;
  }
  tmp_8.fv_1 = tmp_11;
  $this.gv_1 = new Mover(1, $this.dv_1 - 2 | 0);
  var tmp_17 = $this;
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(3);
  // Inline function 'kotlin.repeat' call
  var inductionVariable_3 = 0;
  if (inductionVariable_3 < 3)
    do {
      var index = inductionVariable_3;
      inductionVariable_3 = inductionVariable_3 + 1 | 0;
      var tmp$ret$23 = new Mover(index === 0 ? 1 : $this.cv_1 - 2 | 0, index === 2 ? $this.dv_1 - 2 | 0 : 1);
      list.e(tmp$ret$23);
    }
     while (inductionVariable_3 < 3);
  tmp_17.hv_1 = list;
  $this.iv_1 = 0.0;
  $this.jv_1 = null;
}
function flood($this, goal, from, avoid) {
  var indexedObject = $this.qv_1;
  var inductionVariable = 0;
  var last = indexedObject.length;
  while (inductionVariable < last) {
    var r = indexedObject[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    fill(r, -1);
  }
  var q = ArrayDeque_init_$Create$();
  $this.qv_1[from.a1k_1][from.z1j_1] = 0;
  q.e(imul_0(from.a1k_1, $this.cv_1) + from.z1j_1 | 0);
  $l$loop: while (true) {
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!!q.o()) {
      break $l$loop;
    }
    var v = q.a8();
    var x = v % $this.cv_1 | 0;
    var y = v / $this.cv_1 | 0;
    if ($this.qv_1[y][x] > 0 && goal(x, y)) {
      var cx = x;
      var cy = y;
      while (true) {
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 3)
          $l$loop_0: do {
            var d = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var nx = cx - $this.ov_1[d] | 0;
            var ny = cy - $this.pv_1[d] | 0;
            if ((0 <= nx ? nx < $this.cv_1 : false) && (0 <= ny ? ny < $this.dv_1 : false) && $this.qv_1[ny][nx] === ($this.qv_1[cy][cx] - 1 | 0)) {
              if ($this.qv_1[ny][nx] === 0)
                return d;
              cx = nx;
              cy = ny;
              break $l$loop_0;
            }
          }
           while (inductionVariable_0 <= 3);
      }
    }
    var inductionVariable_1 = 0;
    if (inductionVariable_1 <= 3)
      $l$loop_2: do {
        var d_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var nx_0 = x + $this.ov_1[d_0] | 0;
        var ny_0 = y + $this.pv_1[d_0] | 0;
        if ($this.ev_1[ny_0][nx_0] || $this.qv_1[ny_0][nx_0] >= 0)
          continue $l$loop_2;
        var tmp;
        if (avoid && $this.qv_1[y][x] < 4) {
          var tmp0 = $this.hv_1;
          var tmp$ret$1;
          $l$block_0: {
            // Inline function 'kotlin.collections.any' call
            var tmp_0;
            if (isInterface(tmp0, Collection)) {
              tmp_0 = tmp0.o();
            } else {
              tmp_0 = false;
            }
            if (tmp_0) {
              tmp$ret$1 = false;
              break $l$block_0;
            }
            var _iterator__ex2g4s = tmp0.g();
            while (_iterator__ex2g4s.h()) {
              var element = _iterator__ex2g4s.i();
              if (element.f1k_1 <= 0 && (abs_0(element.z1j_1 - nx_0 | 0) + abs_0(element.a1k_1 - ny_0 | 0) | 0) < 2) {
                tmp$ret$1 = true;
                break $l$block_0;
              }
            }
            tmp$ret$1 = false;
          }
          tmp = tmp$ret$1;
        } else {
          tmp = false;
        }
        if (tmp)
          continue $l$loop_2;
        $this.qv_1[ny_0][nx_0] = $this.qv_1[y][x] + 1 | 0;
        q.e(imul_0(ny_0, $this.cv_1) + nx_0 | 0);
      }
       while (inductionVariable_1 <= 3);
  }
  return -1;
}
function step_0($this, m, d) {
  m.b1k_1 = m.z1j_1;
  m.c1k_1 = m.a1k_1;
  if (d >= 0) {
    m.e1k_1 = d;
    m.z1j_1 = m.z1j_1 + $this.ov_1[d] | 0;
    m.a1k_1 = m.a1k_1 + $this.pv_1[d] | 0;
  }
}
function spin($this, l) {
  // Inline function 'kotlin.collections.maxOf' call
  var iterator = l.g();
  if (!iterator.h())
    throw NoSuchElementException_init_$Create$();
  var maxValue = iterator.i().h1k_1;
  while (iterator.h()) {
    var v = iterator.i().h1k_1;
    if (compareTo(maxValue, v) < 0) {
      maxValue = v;
    }
  }
  var m = maxValue;
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(l, 10));
  var _iterator__ex2g4s = l.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$5 = new Point(m - item.h1k_1 | 0, item.g1k_1);
    destination.e(tmp$ret$5);
  }
  return destination;
}
function fits($this, l, x, y) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(l, Collection)) {
      tmp = l.o();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = l.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp_0;
      var tmp_1;
      var containsUpper = $this.tv_1;
      var containsArg = element.g1k_1 + x | 0;
      if (0 <= containsArg ? containsArg < containsUpper : false) {
        tmp_1 = (element.h1k_1 + y | 0) < $this.uv_1;
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp_0 = (element.h1k_1 + y | 0) < 0 || $this.vv_1[element.h1k_1 + y | 0][element.g1k_1 + x | 0] === 0;
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
}
function spawn($this) {
  var k = $this.hb_1.r12(7);
  $this.zv_1 = k + 1 | 0;
  // Inline function 'kotlin.collections.flatMapIndexed' call
  var tmp0 = $this.wv_1.n(k);
  // Inline function 'kotlin.collections.flatMapIndexedTo' call
  var destination = ArrayList_init_$Create$();
  var index = 0;
  var _iterator__ex2g4s = tmp0.g();
  while (_iterator__ex2g4s.h()) {
    var element = _iterator__ex2g4s.i();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var y = checkIndexOverflow(_unary__edvuaz);
    // Inline function 'kotlin.text.mapIndexedNotNull' call
    // Inline function 'kotlin.text.mapIndexedNotNullTo' call
    var destination_0 = ArrayList_init_$Create$();
    // Inline function 'kotlin.text.forEachIndexed' call
    var index_0 = 0;
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(element)) {
      var item = charSequenceGet(element, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz_0 = index_0;
      index_0 = _unary__edvuaz_0 + 1 | 0;
      var tmp0_safe_receiver = item === _Char___init__impl__6a9atx(35) ? new Point(_unary__edvuaz_0, y) : null;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination_0.e(tmp0_safe_receiver);
      }
    }
    var list = destination_0;
    addAll(destination, list);
  }
  var base = destination;
  var best = 3.4028235E38;
  var q = base;
  $this.aw_1 = 3;
  $this.bw_1 = 0;
  $this.hw_1 = false;
  $this.yv_1 = base;
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 3)
    do {
      var r = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var inductionVariable_1 = 0;
      var last = $this.tv_1;
      if (inductionVariable_1 < last)
        do {
          var x = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          if (fits($this, q, x, 0)) {
            var y_0 = 0;
            while (fits($this, q, x, y_0 + 1 | 0)) {
              y_0 = y_0 + 1 | 0;
            }
            var _iterator__ex2g4s_0 = q.g();
            while (_iterator__ex2g4s_0.h()) {
              var o = _iterator__ex2g4s_0.i();
              $this.vv_1[y_0 + o.h1k_1 | 0][x + o.g1k_1 | 0] = 9;
            }
            var cost = 0.0;
            var prev = -1;
            var full = 0;
            var inductionVariable_2 = 0;
            var last_0 = $this.tv_1;
            if (inductionVariable_2 < last_0)
              do {
                var cx = inductionVariable_2;
                inductionVariable_2 = inductionVariable_2 + 1 | 0;
                var hgt = 0;
                var inductionVariable_3 = 0;
                var last_1 = $this.uv_1;
                if (inductionVariable_3 < last_1)
                  $l$loop: do {
                    var cy = inductionVariable_3;
                    inductionVariable_3 = inductionVariable_3 + 1 | 0;
                    if (!($this.vv_1[cy][cx] === 0)) {
                      hgt = $this.uv_1 - cy | 0;
                      break $l$loop;
                    }
                  }
                   while (inductionVariable_3 < last_1);
                var inductionVariable_4 = $this.uv_1 - hgt | 0;
                var last_2 = $this.uv_1;
                if (inductionVariable_4 < last_2)
                  do {
                    var cy_0 = inductionVariable_4;
                    inductionVariable_4 = inductionVariable_4 + 1 | 0;
                    if ($this.vv_1[cy_0][cx] === 0)
                      cost = cost + 7.5;
                  }
                   while (inductionVariable_4 < last_2);
                cost = cost + hgt * 0.55;
                if (prev >= 0)
                  cost = cost + abs_0(prev - hgt | 0) * 0.36;
                prev = hgt;
              }
               while (inductionVariable_2 < last_0);
            var inductionVariable_5 = 0;
            var last_3 = $this.uv_1;
            if (inductionVariable_5 < last_3)
              do {
                var cy_1 = inductionVariable_5;
                inductionVariable_5 = inductionVariable_5 + 1 | 0;
                var tmp0_0 = $this.vv_1[cy_1];
                var tmp$ret$10;
                $l$block: {
                  // Inline function 'kotlin.collections.all' call
                  var inductionVariable_6 = 0;
                  var last_4 = tmp0_0.length;
                  while (inductionVariable_6 < last_4) {
                    var element_0 = tmp0_0[inductionVariable_6];
                    inductionVariable_6 = inductionVariable_6 + 1 | 0;
                    if (!!(element_0 === 0)) {
                      tmp$ret$10 = false;
                      break $l$block;
                    }
                  }
                  tmp$ret$10 = true;
                }
                if (tmp$ret$10) {
                  full = full + 1 | 0;
                }
              }
               while (inductionVariable_5 < last_3);
            cost = cost - full * 8.0;
            var _iterator__ex2g4s_1 = q.g();
            while (_iterator__ex2g4s_1.h()) {
              var o_0 = _iterator__ex2g4s_1.i();
              $this.vv_1[y_0 + o_0.h1k_1 | 0][x + o_0.g1k_1 | 0] = 0;
            }
            if (cost < best) {
              best = cost;
              $this.cw_1 = x;
              $this.dw_1 = r;
            }
          }
        }
         while (inductionVariable_1 < last);
      q = spin($this, q);
    }
     while (inductionVariable_0 <= 3);
  if (best === 3.4028235E38) {
    var indexedObject = $this.vv_1;
    var inductionVariable_7 = 0;
    var last_5 = indexedObject.length;
    while (inductionVariable_7 < last_5) {
      var r_0 = indexedObject[inductionVariable_7];
      inductionVariable_7 = inductionVariable_7 + 1 | 0;
      fill(r_0, 0);
    }
    $this.iw_1 = 0;
  }
}
function thing($this, i) {
  var tmp;
  if (i < 8) {
    tmp = 0;
  } else {
    // Inline function 'kotlin.Long.rem' call
    var this_0 = bitwiseXor(multiply(numberToLong(i), new Long(7919, 0)), multiply(numberToLong(i), new Long(31, 0)));
    var tmp$ret$0 = modulo(this_0, fromInt(11));
    // Inline function 'kotlin.let' call
    var it = convertToInt(tmp$ret$0);
    tmp = it === 1 ? 1 : it === 4 ? 2 : it === 7 ? 3 : 0;
  }
  return tmp;
}
function blaster$ax($w, this$0, sx, i) {
  return $w / 2 + this$0.tu_1 + ((i % 7 | 0) - 3 | 0) * sx;
}
function blaster$ay(y0, this$0, sy, i) {
  return y0 + this$0.vu_1 + (i / 7 | 0) * sy;
}
function RetroScenes$maze$lambda($tr) {
  return function (x, y) {
    return x === $tr.g1k_1 && y === $tr.h1k_1;
  };
}
function RetroScenes$maze$lambda_0(this$0) {
  return function (x, y) {
    var tmp0 = this$0.hv_1;
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (element.f1k_1 <= 0 && element.z1j_1 === x && element.a1k_1 === y) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
}
function RetroScenes$maze$lambda_1(this$0, $near) {
  return function (x, y) {
    var tmp;
    if (this$0.fv_1[y][x]) {
      var tmp_0;
      if (!$near) {
        tmp_0 = true;
      } else {
        var tmp0 = this$0.hv_1;
        var tmp$ret$0;
        $l$block_0: {
          // Inline function 'kotlin.collections.none' call
          var tmp_1;
          if (isInterface(tmp0, Collection)) {
            tmp_1 = tmp0.o();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
          var _iterator__ex2g4s = tmp0.g();
          while (_iterator__ex2g4s.h()) {
            var element = _iterator__ex2g4s.i();
            if ((abs_0(element.z1j_1 - x | 0) + abs_0(element.a1k_1 - y | 0) | 0) < 4) {
              tmp$ret$0 = false;
              break $l$block_0;
            }
          }
          tmp$ret$0 = true;
        }
        tmp_0 = tmp$ret$0;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
}
function RetroScenes$maze$lambda_2($f, this$0, $m) {
  return function (d) {
    return abs_0(($f.z1j_1 + this$0.ov_1[d] | 0) - $m.z1j_1 | 0) + abs_0(($f.a1k_1 + this$0.pv_1[d] | 0) - $m.a1k_1 | 0) | 0;
  };
}
function maze$at(this$0, o) {
  return new PointF(this$0.lv_1 + (o.b1k_1 + (o.z1j_1 - o.b1k_1 | 0) * o.d1k_1 + 0.5) * this$0.nv_1, this$0.mv_1 + (o.c1k_1 + (o.a1k_1 - o.c1k_1 | 0) * o.d1k_1 + 0.5) * this$0.nv_1);
}
function blocks$box(x0, s, y0, this$0, $c, x, y, k, al) {
  var l = x0 + x * s;
  var u = y0 + y * s;
  var col = this$0.xv_1[coerceIn_1(k - 1 | 0, 0, 6)];
  this$0.sl(this$0.zq(this$0.lr(col, 0, 0.62), al));
  $c.br(l + 2, u + 2, l + s - 2, u + s - 2, this$0.hl_1);
  this$0.ql(this$0.zq(col, al), 3.4);
  $c.br(l + 4, u + 4, l + s - 4, u + s - 4, this$0.hl_1);
  this$0.sl(this$0.zq(this$0.lr(col, 16777215, 0.3), al * 0.8));
  $c.br(l + s * 0.2, u + s * 0.2, l + s * 0.42, u + s * 0.3, this$0.hl_1);
}
function RetroScenes$quest$lambda($i) {
  return function (it) {
    return it < ($i._v - 20 | 0);
  };
}
function RetroScenes() {
  DayScenes.call(this);
  this.ou_1 = HashMap_init_$Create$();
  this.pu_1 = new Paint();
  var tmp = this;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_0 = ['..#.....#..', '...#...#...', '..#######..', '.##.###.##.', '###########', '#.#######.#', '#.#.....#.#', '...##.##...'];
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_1 = ['....##....', '..######..', '.########.', '##.####.##', '##########', '..#....#..', '.#.####.#.', '#........#'];
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp.qu_1 = [tmp_0, tmp_1, ['#..####..#', '#.######.#', '###.##.###', '##########', '.########.', '..##..##..', '.##....##.', '##......##']];
  var tmp_2 = this;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp_2.ru_1 = ['.....#.....', '....###....', '....###....', '..#.###.#..', '..#######..', '.#########.', '###########', '##.##.##.##', '#...#.#...#'];
  var tmp_3 = this;
  var tmp_4 = 0;
  var tmp_5 = booleanArray(28);
  while (tmp_4 < 28) {
    tmp_5[tmp_4] = true;
    tmp_4 = tmp_4 + 1 | 0;
  }
  tmp_3.su_1 = tmp_5;
  this.tu_1 = 0.0;
  this.uu_1 = 1;
  this.vu_1 = 0.0;
  this.wu_1 = 540.0;
  this.xu_1 = -1.0;
  this.yu_1 = 0.0;
  this.zu_1 = 0;
  this.av_1 = ArrayList_init_$Create$();
  this.bv_1 = 0.0;
  this.cv_1 = 15;
  this.dv_1 = 17;
  var tmp_6 = this;
  var tmp_7 = 0;
  var tmp_8 = this.dv_1;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_9 = Array(tmp_8);
  while (tmp_7 < tmp_8) {
    tmp_9[tmp_7] = booleanArray(this.cv_1);
    tmp_7 = tmp_7 + 1 | 0;
  }
  tmp_6.ev_1 = tmp_9;
  var tmp_10 = this;
  var tmp_11 = 0;
  var tmp_12 = this.dv_1;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_13 = Array(tmp_12);
  while (tmp_11 < tmp_12) {
    tmp_13[tmp_11] = booleanArray(this.cv_1);
    tmp_11 = tmp_11 + 1 | 0;
  }
  tmp_10.fv_1 = tmp_13;
  this.gv_1 = null;
  this.hv_1 = emptyList();
  this.iv_1 = 0.0;
  this.jv_1 = null;
  this.kv_1 = 0.0;
  this.lv_1 = 0.0;
  this.mv_1 = 0.0;
  this.nv_1 = 40.0;
  var tmp_14 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_14.ov_1 = new Int32Array([1, 0, -1, 0]);
  var tmp_15 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_15.pv_1 = new Int32Array([0, 1, 0, -1]);
  var tmp_16 = this;
  var tmp_17 = 0;
  var tmp_18 = this.dv_1;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_19 = Array(tmp_18);
  while (tmp_17 < tmp_18) {
    tmp_19[tmp_17] = new Int32Array(this.cv_1);
    tmp_17 = tmp_17 + 1 | 0;
  }
  tmp_16.qv_1 = tmp_19;
  var tmp_20 = this;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_21 = ['##....##', '########', '#.####.#', '########', '########', '#......#', '.######.'];
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp_20.rv_1 = [tmp_21, ['##....##', '########', '#.####.#', '########', '########', '########', '.######.']];
  var tmp_22 = this;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_23 = ['#......#', '##.##.##', '########', '#.####.#', '.######.', '..#..#..'];
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp_22.sv_1 = [tmp_23, ['........', '..#..#..', '.######.', '##.##.##', '########', '#..##..#']];
  this.tv_1 = 10;
  this.uv_1 = 16;
  var tmp_24 = this;
  var tmp_25 = 0;
  var tmp_26 = this.uv_1;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_27 = Array(tmp_26);
  while (tmp_25 < tmp_26) {
    tmp_27[tmp_25] = new Int32Array(this.tv_1);
    tmp_25 = tmp_25 + 1 | 0;
  }
  tmp_24.vv_1 = tmp_27;
  this.wv_1 = listOf_0([listOf('####'), listOf_0(['##', '##']), listOf_0(['.#.', '###']), listOf_0(['#..', '###']), listOf_0(['..#', '###']), listOf_0(['.##', '##.']), listOf_0(['##.', '.##'])]);
  var tmp_28 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_28.xv_1 = new Int32Array([6207696, 13676624, 10514640, 6191312, 13666376, 6863992, 13655658]);
  this.yv_1 = emptyList();
  this.zv_1 = 0;
  this.aw_1 = 3;
  this.bw_1 = 0;
  this.cw_1 = 3;
  this.dw_1 = 0;
  this.ew_1 = 0.0;
  this.fw_1 = 0.0;
  this.gw_1 = emptyList();
  this.hw_1 = false;
  this.iw_1 = 0;
  var tmp_29 = this;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_30 = ['....####....', '...######...', '...######...', '............', '............', '............', '............', '...######...', '...######...', '...######...', '...##..##...', '..##....##..'];
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp_29.jw_1 = [tmp_30, ['....####....', '...######...', '...######...', '............', '............', '............', '............', '...######...', '...######...', '...######...', '....####....', '....####....']];
  var tmp_31 = this;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp_31.kw_1 = ['............', '............', '............', '...######...', '...##.#.#...', '...######...', '....####....', '.........##.', '............', '............', '............', '............'];
  var tmp_32 = this;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp_33 = ['............', '............', '............', '............', '............', '............', '..##........', '.###........', '####........', '###.........', '............', '............'];
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp_32.lw_1 = [tmp_33, ['............', '............', '............', '............', '............', '............', '..##........', '####........', '###.........', '#...........', '............', '............']];
  var tmp_34 = this;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp_34.mw_1 = ['...####...', '..######..', '.##.##.##.', '.########.', '##########', '##########'];
  var tmp_35 = this;
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp_35.nw_1 = ['...#...#.', '.#.#.#.#.', '.########'];
  this.ow_1 = 0.0;
  this.pw_1 = 0.0;
  this.qw_1 = 0.0;
  this.rw_1 = 0;
  this.sw_1 = HashSet_init_$Create$();
}
protoOf(RetroScenes).vw = function (c, s, x, y, px, col, flip) {
  // Inline function 'kotlin.collections.getOrPut' call
  var this_0 = this.ou_1;
  var value = this_0.f1(s);
  var tmp;
  if (value == null) {
    // Inline function 'kotlin.also' call
    var this_1 = Companion_instance_17.el(s[0].length, s.length, Config_ARGB_8888_getInstance());
    var inductionVariable = 0;
    var last = s.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        var last_0 = charSequenceLength(s[j]) - 1 | 0;
        if (inductionVariable_0 <= last_0)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (charCodeAt(s[j], i) === _Char___init__impl__6a9atx(35)) {
              this_1.i1k(i, j, -1);
            }
          }
           while (inductionVariable_0 <= last_0);
      }
       while (inductionVariable <= last);
    var answer = this_1;
    this_0.v2(s, answer);
    tmp = answer;
  } else {
    tmp = value;
  }
  var b = tmp;
  this.pu_1.wk_1 = new PorterDuffColorFilter(this.x10(-16777216 | col), Mode_SRC_IN_getInstance());
  this.pu_1.xk_1 = false;
  var w = b.v13_1 * px;
  var h = b.w13_1 * px;
  if (flip) {
    c.wl();
    c.a1h(-1.0, 1.0, x + w / 2, 0.0);
  }
  c.ir(b, null, new RectF(x, y, x + w, y + h), this.pu_1);
  if (flip) {
    c.bm();
  }
};
protoOf(RetroScenes).tw = function (c, s, x, y, px, col, flip, $super) {
  flip = flip === VOID ? false : flip;
  var tmp;
  if ($super === VOID) {
    this.vw(c, s, x, y, px, col, flip);
    tmp = Unit_instance;
  } else {
    tmp = $super.vw.call(this, c, s, x, y, px, col, flip);
  }
  return tmp;
};
protoOf(RetroScenes).px = function (c, w, h, t) {
  this.o10(c, w, h, t, 70, 1.0);
  var y0 = this.bo(h) + 80;
  var big = h > 1700;
  var px = big ? 7.0 : 5.4;
  // Inline function 'kotlin.math.min' call
  var sx = Math.min(w, 1200.0) / 9.0;
  var sy = big ? 104.0 : 74.0;
  var base = h - (big ? 210 : 130);
  var tmp = this;
  var tmp_0 = this.tu_1;
  var tmp_1 = this.uu_1 * this.za_1;
  // Inline function 'kotlin.collections.count' call
  var count = 0;
  var indexedObject = this.su_1;
  var inductionVariable = 0;
  var last = indexedObject.length;
  while (inductionVariable < last) {
    var element = indexedObject[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    if (!element) {
      count = count + 1 | 0;
    }
  }
  var tmp$ret$1 = count;
  tmp.tu_1 = tmp_0 + tmp_1 * (34 + imul_0(3, tmp$ret$1) | 0);
  // Inline function 'kotlin.math.abs' call
  var x = this.tu_1;
  if (Math.abs(x) > w / 2 - sx * 3.6) {
    this.tu_1 = coerceIn(this.tu_1, -(w / 2 - sx * 3.6), w / 2 - sx * 3.6);
    this.uu_1 = this.tu_1 > 0 ? -1 : 1;
    this.vu_1 = this.vu_1 + 16;
  }
  // Inline function 'kotlin.intArrayOf' call
  var cols = new Int32Array([11561688, 6207704, 8116367, 14201950]);
  var inductionVariable_0 = 0;
  var last_0 = this.su_1.length - 1 | 0;
  if (inductionVariable_0 <= last_0)
    do {
      var i = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if (this.su_1[i]) {
        var s = this.qu_1[(i / 7 | 0) % 3 | 0];
        var hop = ((numberToInt(t * 1.6) + i | 0) % 2 | 0) === 0 ? 4.0 : 0.0;
        this.tw(c, s, blaster$ax(w, this, sx, i) - s[0].length * px / 2, blaster$ay(y0, this, sy, i) + hop, px, cols[i / 7 | 0]);
      }
    }
     while (inductionVariable_0 <= last_0);
  var tmp_2;
  if (this.xu_1 >= 0) {
    tmp_2 = this.xu_1;
  } else {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = get_indices_1(this.su_1);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable_1 = tmp0.t_1;
    var last_1 = tmp0.u_1;
    if (inductionVariable_1 <= last_1)
      do {
        var element_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var it = element_0;
        if (this.su_1[it]) {
          destination.e(element_0);
        }
      }
       while (!(element_0 === last_1));
    var tmp$ret$8;
    $l$block_0: {
      // Inline function 'kotlin.collections.minByOrNull' call
      var iterator = destination.g();
      if (!iterator.h()) {
        tmp$ret$8 = null;
        break $l$block_0;
      }
      var minElem = iterator.i();
      if (!iterator.h()) {
        tmp$ret$8 = minElem;
        break $l$block_0;
      }
      var it_0 = minElem;
      // Inline function 'kotlin.math.abs' call
      var x_0 = blaster$ax(w, this, sx, it_0) - this.wu_1;
      var minValue = Math.abs(x_0);
      do {
        var e = iterator.i();
        // Inline function 'kotlin.math.abs' call
        var x_1 = blaster$ax(w, this, sx, e) - this.wu_1;
        var v = Math.abs(x_1);
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.h());
      tmp$ret$8 = minElem;
    }
    var tmp0_safe_receiver = tmp$ret$8;
    var tmp_3;
    if (tmp0_safe_receiver == null) {
      tmp_3 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_3 = blaster$ax(w, this, sx, tmp0_safe_receiver) + imul_0(this.uu_1, 30);
    }
    var tmp1_elvis_lhs = tmp_3;
    tmp_2 = tmp1_elvis_lhs == null ? w / 2 : tmp1_elvis_lhs;
  }
  var goal = tmp_2;
  this.wu_1 = this.wu_1 + coerceIn(goal - this.wu_1, -420 * this.za_1, 420 * this.za_1);
  this.yu_1 = this.yu_1 - this.za_1;
  var tmp_4;
  // Inline function 'kotlin.math.abs' call
  var x_2 = goal - this.wu_1;
  if (Math.abs(x_2) < 8) {
    tmp_4 = this.xu_1 >= 0;
  } else {
    tmp_4 = false;
  }
  if (tmp_4)
    this.xu_1 = -1.0;
  if (this.yu_1 < 0 && this.za_1 > 0 && this.bv_1 <= 0) {
    this.yu_1 = 0.75;
    this.av_1.e(new PointF(this.wu_1, base - 20));
  }
  var i_0 = this.av_1.g();
  while (i_0.h()) {
    var s_0 = i_0.i();
    s_0.e1b_1 = s_0.e1b_1 - 860 * this.za_1;
    this.sl(-2039632);
    c.br(s_0.d1b_1 - 4, s_0.e1b_1 - 18, s_0.d1b_1 + 4, s_0.e1b_1 + 6, this.hl_1);
    var tmp0_0 = get_indices_1(this.su_1);
    var tmp$ret$16;
    $l$block_1: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var inductionVariable_2 = tmp0_0.t_1;
      var last_2 = tmp0_0.u_1;
      if (inductionVariable_2 <= last_2)
        do {
          var element_1 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          var it_1 = element_1;
          var tmp_5;
          var tmp_6;
          var tmp_7;
          if (this.su_1[it_1]) {
            // Inline function 'kotlin.math.abs' call
            var x_3 = blaster$ax(w, this, sx, it_1) - s_0.d1b_1;
            tmp_7 = Math.abs(x_3) < px * 6;
          } else {
            tmp_7 = false;
          }
          if (tmp_7) {
            tmp_6 = s_0.e1b_1 > blaster$ay(y0, this, sy, it_1) - 6;
          } else {
            tmp_6 = false;
          }
          if (tmp_6) {
            tmp_5 = s_0.e1b_1 < blaster$ay(y0, this, sy, it_1) + px * 8;
          } else {
            tmp_5 = false;
          }
          if (tmp_5) {
            tmp$ret$16 = element_1;
            break $l$block_1;
          }
        }
         while (!(element_1 === last_2));
      tmp$ret$16 = null;
    }
    var hit = tmp$ret$16;
    if (!(hit == null)) {
      this.su_1[hit] = false;
      this.zu_1 = this.zu_1 + imul_0(10, 4 - (hit / 7 | 0) | 0) | 0;
      this.zx(blaster$ax(w, this, sx, hit), blaster$ay(y0, this, sy, hit) + 26, 12, 230.0, 5.0, new Int32Array([cols[hit / 7 | 0]]));
      i_0.b2();
    } else if (s_0.e1b_1 < y0 - 60) {
      i_0.b2();
    }
  }
  var tmp0_1 = this.su_1;
  var tmp$ret$19;
  $l$block_2: {
    // Inline function 'kotlin.collections.none' call
    var inductionVariable_3 = 0;
    var last_3 = tmp0_1.length;
    while (inductionVariable_3 < last_3) {
      var element_2 = tmp0_1[inductionVariable_3];
      inductionVariable_3 = inductionVariable_3 + 1 | 0;
      if (element_2) {
        tmp$ret$19 = false;
        break $l$block_2;
      }
    }
    tmp$ret$19 = true;
  }
  if (tmp$ret$19) {
    this.bv_1 = this.bv_1 + this.za_1;
    if (this.bv_1 > 1.6) {
      fill_1(this.su_1, true);
      this.vu_1 = 0.0;
      this.bv_1 = 0.0;
    }
  } else {
    if (this.vu_1 > base - y0 - sy * 4.4)
      this.vu_1 = 0.0;
  }
  this.tw(c, this.ru_1, this.wu_1 - 5.5 * px, base, px, 12170440);
  var tmp_8 = this.wu_1;
  var tmp_9 = base + 10 * px;
  // Inline function 'kotlin.math.sin' call
  var x_4 = t * 20;
  var tmp$ret$21 = Math.sin(x_4);
  this.cr(c, tmp_8, tmp_9, 26.0 + 8 * tmp$ret$21, 14712892, 0.7);
  this.ql(-12617136, 4.0);
  c.dl(40.0, base + 13 * px, w - 40, base + 13 * px, this.hl_1);
  this.ay(c, 0.0);
  score(this, c, format('SCORE %05d', [this.zu_1 % 100000 | 0]), w, h);
};
protoOf(RetroScenes).qx = function (c, w, h, t) {
  if (this.gv_1 == null) {
    newMaze(this);
  }
  var m = ensureNotNull(this.gv_1);
  var y0 = this.bo(h) + 56;
  var tmp = this;
  var tmp0 = (w - 70) / this.cv_1;
  // Inline function 'kotlin.math.min' call
  var b = (h - y0 - 60) / this.dv_1;
  tmp.nv_1 = Math.min(tmp0, b);
  this.lv_1 = (w - this.nv_1 * this.cv_1) / 2;
  this.mv_1 = y0;
  var tmp_0 = this;
  // Inline function 'kotlin.math.max' call
  var b_0 = this.iv_1 - this.za_1;
  tmp_0.iv_1 = Math.max(0.0, b_0);
  var tmp_1 = this;
  // Inline function 'kotlin.math.max' call
  var b_1 = this.kv_1 - this.za_1;
  tmp_1.kv_1 = Math.max(0.0, b_1);
  if (this.kv_1 <= 0.0) {
    m.d1k_1 = m.d1k_1 + this.za_1 / 0.19;
    if (m.d1k_1 >= 1.0) {
      m.d1k_1 = 0.0;
      if (this.fv_1[m.a1k_1][m.z1j_1]) {
        this.fv_1[m.a1k_1][m.z1j_1] = false;
        this.zu_1 = this.zu_1 + 1 | 0;
      }
      var tmp0_safe_receiver = this.jv_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        if (tmp0_safe_receiver.g1k_1 === m.z1j_1 && tmp0_safe_receiver.h1k_1 === m.a1k_1) {
          this.jv_1 = null;
          this.iv_1 = 7.0;
        }
      }
      var tmp_2;
      if (this.iv_1 <= 0) {
        var tmp0_0 = this.hv_1;
        var tmp$ret$5;
        $l$block_0: {
          // Inline function 'kotlin.collections.any' call
          var tmp_3;
          if (isInterface(tmp0_0, Collection)) {
            tmp_3 = tmp0_0.o();
          } else {
            tmp_3 = false;
          }
          if (tmp_3) {
            tmp$ret$5 = false;
            break $l$block_0;
          }
          var _iterator__ex2g4s = tmp0_0.g();
          while (_iterator__ex2g4s.h()) {
            var element = _iterator__ex2g4s.i();
            if (element.f1k_1 <= 0 && (abs_0(element.z1j_1 - m.z1j_1 | 0) + abs_0(element.a1k_1 - m.a1k_1 | 0) | 0) < 3) {
              tmp$ret$5 = true;
              break $l$block_0;
            }
          }
          tmp$ret$5 = false;
        }
        tmp_2 = tmp$ret$5;
      } else {
        tmp_2 = false;
      }
      var near = tmp_2;
      var tr = this.jv_1;
      var tmp_4;
      if (!(tr == null)) {
        tmp_4 = flood(this, RetroScenes$maze$lambda(tr), m, true);
      } else if (this.iv_1 > 1) {
        tmp_4 = flood(this, RetroScenes$maze$lambda_0(this), m, false);
      } else {
        tmp_4 = -1;
      }
      var d = tmp_4;
      if (d < 0) {
        d = flood(this, RetroScenes$maze$lambda_1(this, near), m, this.iv_1 <= 0);
      }
      if (d < 0) {
        // Inline function 'kotlin.collections.filter' call
        var tmp0_1 = numberRangeToNumber(0, 3);
        // Inline function 'kotlin.collections.filterTo' call
        var destination = ArrayList_init_$Create$();
        var inductionVariable = tmp0_1.t_1;
        var last = tmp0_1.u_1;
        if (inductionVariable <= last)
          do {
            var element_0 = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var it = element_0;
            if (!this.ev_1[m.a1k_1 + this.pv_1[it] | 0][m.z1j_1 + this.ov_1[it] | 0]) {
              destination.e(element_0);
            }
          }
           while (!(element_0 === last));
        var tmp$ret$10;
        $l$block_2: {
          // Inline function 'kotlin.collections.maxByOrNull' call
          var iterator = destination.g();
          if (!iterator.h()) {
            tmp$ret$10 = null;
            break $l$block_2;
          }
          var maxElem = iterator.i();
          if (!iterator.h()) {
            tmp$ret$10 = maxElem;
            break $l$block_2;
          }
          var q = maxElem;
          // Inline function 'kotlin.collections.minOf' call
          var iterator_0 = this.hv_1.g();
          if (!iterator_0.h())
            throw NoSuchElementException_init_$Create$();
          var it_0 = iterator_0.i();
          var minValue = abs_0((it_0.z1j_1 - m.z1j_1 | 0) - this.ov_1[q] | 0) + abs_0((it_0.a1k_1 - m.a1k_1 | 0) - this.pv_1[q] | 0) | 0;
          while (iterator_0.h()) {
            var it_1 = iterator_0.i();
            var v = abs_0((it_1.z1j_1 - m.z1j_1 | 0) - this.ov_1[q] | 0) + abs_0((it_1.a1k_1 - m.a1k_1 | 0) - this.pv_1[q] | 0) | 0;
            if (compareTo(minValue, v) > 0) {
              minValue = v;
            }
          }
          var maxValue = minValue;
          do {
            var e = iterator.i();
            // Inline function 'kotlin.collections.minOf' call
            var iterator_1 = this.hv_1.g();
            if (!iterator_1.h())
              throw NoSuchElementException_init_$Create$();
            var it_2 = iterator_1.i();
            var minValue_0 = abs_0((it_2.z1j_1 - m.z1j_1 | 0) - this.ov_1[e] | 0) + abs_0((it_2.a1k_1 - m.a1k_1 | 0) - this.pv_1[e] | 0) | 0;
            while (iterator_1.h()) {
              var it_3 = iterator_1.i();
              var v_0 = abs_0((it_3.z1j_1 - m.z1j_1 | 0) - this.ov_1[e] | 0) + abs_0((it_3.a1k_1 - m.a1k_1 | 0) - this.pv_1[e] | 0) | 0;
              if (compareTo(minValue_0, v_0) > 0) {
                minValue_0 = v_0;
              }
            }
            var v_1 = minValue_0;
            if (compareTo(maxValue, v_1) < 0) {
              maxElem = e;
              maxValue = v_1;
            }
          }
           while (iterator.h());
          tmp$ret$10 = maxElem;
        }
        var tmp1_elvis_lhs = tmp$ret$10;
        d = tmp1_elvis_lhs == null ? -1 : tmp1_elvis_lhs;
      }
      step_0(this, m, d);
      var tmp0_2 = this.fv_1;
      var tmp$ret$19;
      $l$block_4: {
        // Inline function 'kotlin.collections.none' call
        var inductionVariable_0 = 0;
        var last_0 = tmp0_2.length;
        while (inductionVariable_0 < last_0) {
          var element_1 = tmp0_2[inductionVariable_0];
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var tmp$ret$21;
          $l$block_3: {
            // Inline function 'kotlin.collections.any' call
            var inductionVariable_1 = 0;
            var last_1 = element_1.length;
            while (inductionVariable_1 < last_1) {
              var element_2 = element_1[inductionVariable_1];
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              if (element_2) {
                tmp$ret$21 = true;
                break $l$block_3;
              }
            }
            tmp$ret$21 = false;
          }
          if (tmp$ret$21) {
            tmp$ret$19 = false;
            break $l$block_4;
          }
        }
        tmp$ret$19 = true;
      }
      if (tmp$ret$19) {
        newMaze(this);
      }
    }
    var iterator_2 = this.hv_1.g();
    var index = 0;
    while (iterator_2.h()) {
      var i = index;
      index = index + 1 | 0;
      var f = iterator_2.i();
      var tmp_5 = f;
      // Inline function 'kotlin.math.max' call
      var b_2 = f.f1k_1 - this.za_1;
      tmp_5.f1k_1 = Math.max(0.0, b_2);
      f.d1k_1 = f.d1k_1 + this.za_1 / (this.iv_1 > 0 ? 0.42 : 0.27);
      if (f.d1k_1 >= 1.0) {
        f.d1k_1 = 0.0;
        // Inline function 'kotlin.collections.filter' call
        var tmp0_3 = numberRangeToNumber(0, 3);
        // Inline function 'kotlin.collections.filterTo' call
        var destination_0 = ArrayList_init_$Create$();
        var inductionVariable_2 = tmp0_3.t_1;
        var last_2 = tmp0_3.u_1;
        if (inductionVariable_2 <= last_2)
          do {
            var element_3 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var it_4 = element_3;
            if (!this.ev_1[f.a1k_1 + this.pv_1[it_4] | 0][f.z1j_1 + this.ov_1[it_4] | 0] && !(((it_4 + 2 | 0) % 4 | 0) === f.e1k_1)) {
              destination_0.e(element_3);
            }
          }
           while (!(element_3 === last_2));
        var o = destination_0;
        var hunt = this.hb_1.r12(10) < (5 - i | 0);
        var key = RetroScenes$maze$lambda_2(f, this, m);
        var tmp_6;
        if (o.o()) {
          tmp_6 = (f.e1k_1 + 2 | 0) % 4 | 0;
        } else if (this.iv_1 > 0) {
          var tmp$ret$27;
          $l$block_6: {
            // Inline function 'kotlin.collections.maxByOrNull' call
            var iterator_3 = o.g();
            if (!iterator_3.h()) {
              tmp$ret$27 = null;
              break $l$block_6;
            }
            var maxElem_0 = iterator_3.i();
            if (!iterator_3.h()) {
              tmp$ret$27 = maxElem_0;
              break $l$block_6;
            }
            var maxValue_0 = key(maxElem_0);
            do {
              var e_0 = iterator_3.i();
              var v_2 = key(e_0);
              if (compareTo(maxValue_0, v_2) < 0) {
                maxElem_0 = e_0;
                maxValue_0 = v_2;
              }
            }
             while (iterator_3.h());
            tmp$ret$27 = maxElem_0;
          }
          tmp_6 = ensureNotNull(tmp$ret$27);
        } else if (hunt) {
          var tmp$ret$28;
          $l$block_8: {
            // Inline function 'kotlin.collections.minByOrNull' call
            var iterator_4 = o.g();
            if (!iterator_4.h()) {
              tmp$ret$28 = null;
              break $l$block_8;
            }
            var minElem = iterator_4.i();
            if (!iterator_4.h()) {
              tmp$ret$28 = minElem;
              break $l$block_8;
            }
            var minValue_1 = key(minElem);
            do {
              var e_1 = iterator_4.i();
              var v_3 = key(e_1);
              if (compareTo(minValue_1, v_3) > 0) {
                minElem = e_1;
                minValue_1 = v_3;
              }
            }
             while (iterator_4.h());
            tmp$ret$28 = minElem;
          }
          tmp_6 = ensureNotNull(tmp$ret$28);
        } else {
          tmp_6 = o.n(this.hb_1.r12(o.j()));
        }
        step_0(this, f, tmp_6);
      }
      var tmp_7;
      var tmp_8;
      if (f.f1k_1 <= 0) {
        // Inline function 'kotlin.math.abs' call
        var x = f.z1j_1 + 0.0 - m.z1j_1;
        var tmp_9 = Math.abs(x);
        // Inline function 'kotlin.math.abs' call
        var x_0 = f.a1k_1 + 0.0 - m.a1k_1;
        tmp_8 = tmp_9 + Math.abs(x_0) < 0.5;
      } else {
        tmp_8 = false;
      }
      if (tmp_8) {
        tmp_7 = this.gv_1 === m;
      } else {
        tmp_7 = false;
      }
      if (tmp_7) {
        var sx = this.lv_1 + (f.z1j_1 + 0.5) * this.nv_1;
        var sy = this.mv_1 + (f.a1k_1 + 0.5) * this.nv_1;
        if (this.iv_1 > 0) {
          f.f1k_1 = 4.0;
          this.zu_1 = this.zu_1 + 50 | 0;
          this.zx(sx, sy, 14, 240.0, 5.0, new Int32Array([9083624]));
          f.z1j_1 = this.cv_1 / 2 | 0 | 1;
          f.a1k_1 = this.dv_1 / 2 | 0 | 1;
          f.b1k_1 = f.z1j_1;
          f.c1k_1 = f.a1k_1;
        } else {
          this.kv_1 = 1.2;
          this.zx(sx, sy, 20, 260.0, 6.0, new Int32Array([8116367]));
          m.z1j_1 = 1;
          m.a1k_1 = this.dv_1 - 2 | 0;
          m.b1k_1 = 1;
          m.c1k_1 = m.a1k_1;
          var _iterator__ex2g4s_0 = this.hv_1.g();
          while (_iterator__ex2g4s_0.h()) {
            var g = _iterator__ex2g4s_0.i();
            g.f1k_1 = 2.5;
          }
        }
      }
    }
  }
  this.ql(-11773272, this.nv_1 * 0.16);
  var inductionVariable_3 = 0;
  var last_3 = this.dv_1;
  if (inductionVariable_3 < last_3)
    do {
      var y = inductionVariable_3;
      inductionVariable_3 = inductionVariable_3 + 1 | 0;
      var inductionVariable_4 = 0;
      var last_4 = this.cv_1;
      if (inductionVariable_4 < last_4)
        do {
          var x_1 = inductionVariable_4;
          inductionVariable_4 = inductionVariable_4 + 1 | 0;
          if (this.ev_1[y][x_1]) {
            var cx = this.lv_1 + (x_1 + 0.5) * this.nv_1;
            var cy = this.mv_1 + (y + 0.5) * this.nv_1;
            if ((x_1 + 1 | 0) < this.cv_1 && this.ev_1[y][x_1 + 1 | 0]) {
              c.dl(cx, cy, cx + this.nv_1, cy, this.hl_1);
            }
            if ((y + 1 | 0) < this.dv_1 && this.ev_1[y + 1 | 0][x_1]) {
              c.dl(cx, cy, cx, cy + this.nv_1, this.hl_1);
            }
          }
        }
         while (inductionVariable_4 < last_4);
    }
     while (inductionVariable_3 < last_3);
  var inductionVariable_5 = 0;
  var last_5 = this.dv_1;
  if (inductionVariable_5 < last_5)
    do {
      var y_0 = inductionVariable_5;
      inductionVariable_5 = inductionVariable_5 + 1 | 0;
      var inductionVariable_6 = 0;
      var last_6 = this.cv_1;
      if (inductionVariable_6 < last_6)
        do {
          var x_2 = inductionVariable_6;
          inductionVariable_6 = inductionVariable_6 + 1 | 0;
          if (this.fv_1[y_0][x_2]) {
            this.sl(-3626888);
            c.br(this.lv_1 + (x_2 + 0.5) * this.nv_1 - 3.5, this.mv_1 + (y_0 + 0.5) * this.nv_1 - 3.5, this.lv_1 + (x_2 + 0.5) * this.nv_1 + 3.5, this.mv_1 + (y_0 + 0.5) * this.nv_1 + 3.5, this.hl_1);
          }
        }
         while (inductionVariable_6 < last_6);
    }
     while (inductionVariable_5 < last_5);
  var tmp2_safe_receiver = this.jv_1;
  if (tmp2_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    var tmp_10 = this.nv_1;
    // Inline function 'kotlin.math.sin' call
    var x_3 = t * 6;
    var s = tmp_10 * (0.24 + 0.05 * Math.sin(x_3));
    this.cr(c, this.lv_1 + (tmp2_safe_receiver.g1k_1 + 0.5) * this.nv_1, this.mv_1 + (tmp2_safe_receiver.h1k_1 + 0.5) * this.nv_1, s * 3, 15231610, 0.6);
    this.sl(-1545606);
    c.gl(this.lv_1 + (tmp2_safe_receiver.g1k_1 + 0.5) * this.nv_1, this.mv_1 + (tmp2_safe_receiver.h1k_1 + 0.5) * this.nv_1, s, this.hl_1);
  }
  var u = this.nv_1 * 0.78 / 8;
  var iterator_5 = this.hv_1.g();
  var index_0 = 0;
  while (iterator_5.h()) {
    var i_0 = index_0;
    index_0 = index_0 + 1 | 0;
    var f_0 = iterator_5.i();
    if (f_0.f1k_1 <= 0) {
      var q_0 = maze$at(this, f_0);
      var tmp_11 = this.sv_1[(numberToInt(t * 5) + i_0 | 0) % 2 | 0];
      var tmp_12 = q_0.d1b_1 - 4 * u;
      var tmp_13 = q_0.e1b_1 - 3 * u;
      var tmp_14;
      if (this.iv_1 > 0) {
        tmp_14 = this.iv_1 < 2 && (numberToInt(t * 6) % 2 | 0) === 0 ? 13158616 : 5925584;
      } else {
        // Inline function 'kotlin.intArrayOf' call
        tmp_14 = (new Int32Array([14180442, 13138624, 14195278]))[i_0];
      }
      this.tw(c, tmp_11, tmp_12, tmp_13, u, tmp_14);
    }
  }
  if (this.kv_1 <= 0.0) {
    var q_1 = maze$at(this, m);
    this.tw(c, this.rv_1[numberToInt(t * 7) % 2 | 0], q_1.d1b_1 - 4 * u, q_1.e1b_1 - 3.5 * u, u, this.iv_1 > 0 ? 13168794 : 8116367);
  }
  this.ay(c, 0.0);
  score(this, c, format('SCORE %05d', [this.zu_1 % 100000 | 0]), w, h);
};
protoOf(RetroScenes).rx = function (c, w, h, t) {
  var y0 = this.bo(h) + 56;
  var tmp0 = (h - y0 - 70) / this.uv_1;
  // Inline function 'kotlin.math.min' call
  var b = (w - 80) / this.tv_1;
  var s = Math.min(tmp0, b);
  var x0 = (w - s * this.tv_1) / 2;
  if (this.yv_1.o()) {
    spawn(this);
  }
  if (this.fw_1 > 0) {
    this.fw_1 = this.fw_1 - this.za_1;
    if (this.fw_1 <= 0) {
      // Inline function 'kotlin.collections.filterIndexed' call
      var tmp0_0 = this.vv_1;
      // Inline function 'kotlin.collections.filterIndexedTo' call
      var destination = ArrayList_init_$Create$();
      // Inline function 'kotlin.collections.forEachIndexed' call
      var index = 0;
      var inductionVariable = 0;
      var last = tmp0_0.length;
      while (inductionVariable < last) {
        var item = tmp0_0[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        if (!this.gw_1.z(_unary__edvuaz)) {
          destination.e(item);
        }
      }
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
      var _iterator__ex2g4s = destination.g();
      while (_iterator__ex2g4s.h()) {
        var item_0 = _iterator__ex2g4s.i();
        var tmp$ret$8 = clone(item_0);
        destination_0.e(tmp$ret$8);
      }
      var keep = destination_0;
      var inductionVariable_0 = 0;
      var last_0 = this.uv_1;
      if (inductionVariable_0 < last_0)
        do {
          var y = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var q = y - this.gw_1.j() | 0;
          if (q >= 0) {
            var tmp0_1 = keep.n(q);
            // Inline function 'kotlin.collections.copyInto' call
            var destination_1 = this.vv_1[y];
            var endIndex = tmp0_1.length;
            // Inline function 'kotlin.js.unsafeCast' call
            // Inline function 'kotlin.js.asDynamic' call
            var tmp = tmp0_1;
            // Inline function 'kotlin.js.unsafeCast' call
            // Inline function 'kotlin.js.asDynamic' call
            arrayCopy(tmp, destination_1, 0, 0, endIndex);
          } else {
            fill(this.vv_1[y], 0);
          }
        }
         while (inductionVariable_0 < last_0);
      this.iw_1 = this.iw_1 + this.gw_1.j() | 0;
      this.gw_1 = emptyList();
      spawn(this);
    }
  } else {
    this.ew_1 = this.ew_1 + this.za_1 / (this.hw_1 ? 0.025 : 0.24);
    while (this.ew_1 >= 1.0 && this.fw_1 <= 0) {
      this.ew_1 = this.ew_1 - 1.0;
      if (this.dw_1 > 0) {
        var r = spin(this, this.yv_1);
        if (fits(this, r, this.aw_1, this.bw_1))
          this.yv_1 = r;
        this.dw_1 = this.dw_1 - 1 | 0;
      } else if (!(this.aw_1 === this.cw_1)) {
        var n = this.aw_1 + (this.cw_1 > this.aw_1 ? 1 : -1) | 0;
        if (fits(this, this.yv_1, n, this.bw_1))
          this.aw_1 = n;
        else
          this.cw_1 = this.aw_1;
      }
      if (fits(this, this.yv_1, this.aw_1, this.bw_1 + 1 | 0)) {
        this.bw_1 = this.bw_1 + 1 | 0;
      } else {
        var _iterator__ex2g4s_0 = this.yv_1.g();
        while (_iterator__ex2g4s_0.h()) {
          var o = _iterator__ex2g4s_0.i();
          if ((this.bw_1 + o.h1k_1 | 0) >= 0) {
            this.vv_1[this.bw_1 + o.h1k_1 | 0][this.aw_1 + o.g1k_1 | 0] = this.zv_1;
          }
        }
        var tmp_0 = this;
        // Inline function 'kotlin.collections.filter' call
        var tmp0_2 = get_indices_0(this.vv_1);
        // Inline function 'kotlin.collections.filterTo' call
        var destination_2 = ArrayList_init_$Create$();
        var inductionVariable_1 = tmp0_2.t_1;
        var last_1 = tmp0_2.u_1;
        if (inductionVariable_1 <= last_1)
          do {
            var element = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var r_0 = element;
            var tmp0_3 = this.vv_1[r_0];
            var tmp$ret$17;
            $l$block: {
              // Inline function 'kotlin.collections.all' call
              var inductionVariable_2 = 0;
              var last_2 = tmp0_3.length;
              while (inductionVariable_2 < last_2) {
                var element_0 = tmp0_3[inductionVariable_2];
                inductionVariable_2 = inductionVariable_2 + 1 | 0;
                if (!!(element_0 === 0)) {
                  tmp$ret$17 = false;
                  break $l$block;
                }
              }
              tmp$ret$17 = true;
            }
            if (tmp$ret$17) {
              destination_2.e(element);
            }
          }
           while (!(element === last_1));
        tmp_0.gw_1 = destination_2;
        // Inline function 'kotlin.collections.isNotEmpty' call
        if (!this.gw_1.o())
          this.fw_1 = 0.45;
        else {
          spawn(this);
        }
      }
    }
  }
  this.ql(-11909528, 5.0);
  c.br(x0 - 6, y0 - 6, x0 + s * this.tv_1 + 6, y0 + s * this.uv_1 + 6, this.hl_1);
  var inductionVariable_3 = 0;
  var last_3 = this.uv_1;
  if (inductionVariable_3 < last_3)
    do {
      var y_0 = inductionVariable_3;
      inductionVariable_3 = inductionVariable_3 + 1 | 0;
      var inductionVariable_4 = 0;
      var last_4 = this.tv_1;
      if (inductionVariable_4 < last_4)
        do {
          var x = inductionVariable_4;
          inductionVariable_4 = inductionVariable_4 + 1 | 0;
          if (!(this.vv_1[y_0][x] === 0)) {
            if (this.gw_1.z(y_0)) {
              // Inline function 'kotlin.math.sin' call
              var x_0 = this.fw_1 * 14;
              // Inline function 'kotlin.math.abs' call
              var x_1 = Math.sin(x_0);
              var tmp$ret$21 = Math.abs(x_1);
              this.sl(this.zq(15130879, 0.3 + 0.6 * tmp$ret$21));
              c.br(x0 + x * s, y0 + y_0 * s, x0 + x * s + s, y0 + y_0 * s + s, this.hl_1);
            } else {
              blocks$box(x0, s, y0, this, c, x, y_0, this.vv_1[y_0][x], 1.0);
            }
          }
        }
         while (inductionVariable_4 < last_4);
    }
     while (inductionVariable_3 < last_3);
  if (this.fw_1 <= 0) {
    var gy = this.bw_1;
    while (fits(this, this.yv_1, this.aw_1, gy + 1 | 0)) {
      gy = gy + 1 | 0;
    }
    var _iterator__ex2g4s_1 = this.yv_1.g();
    while (_iterator__ex2g4s_1.h()) {
      var o_0 = _iterator__ex2g4s_1.i();
      this.ql(this.zq(this.xv_1[this.zv_1 - 1 | 0], 0.3), 2.0);
      c.br(x0 + (this.aw_1 + o_0.g1k_1 | 0) * s + 5, y0 + (gy + o_0.h1k_1 | 0) * s + 5, x0 + ((this.aw_1 + o_0.g1k_1 | 0) + 1 | 0) * s - 5, y0 + ((gy + o_0.h1k_1 | 0) + 1 | 0) * s - 5, this.hl_1);
    }
    var _iterator__ex2g4s_2 = this.yv_1.g();
    while (_iterator__ex2g4s_2.h()) {
      var o_1 = _iterator__ex2g4s_2.i();
      blocks$box(x0, s, y0, this, c, this.aw_1 + o_1.g1k_1 | 0, this.bw_1 + o_1.h1k_1 | 0, this.zv_1, 1.0);
    }
  }
  score(this, c, format('LINES %03d', [this.iw_1 % 1000 | 0]), w, h);
};
protoOf(RetroScenes).sx = function (c, w, h, t) {
  var s = h > 1700 ? 88.0 : 64.0;
  var g = h - (h > 1700 ? 300 : 180);
  var px = s / 9;
  var y0 = this.bo(h);
  var sky = this.lr(this.lr(1317434, 3831976, this.nq_1), 13133896, this.oq_1 * 0.8);
  var inductionVariable = 0;
  if (inductionVariable <= 6)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = 0.06 + 0.07 * i;
      var tmp0 = this.nq_1;
      // Inline function 'kotlin.math.max' call
      var b = this.oq_1;
      var tmp$ret$0 = Math.max(tmp0, b);
      this.sl(this.zq(sky, tmp * (0.6 + 0.4 * tmp$ret$0)));
      c.br(-40.0, y0 + (g - y0) * i / 7, w + 40, y0 + (g - y0) * (i + 1 | 0) / 7 + 1, this.hl_1);
    }
     while (inductionVariable <= 6);
  if (this.nq_1 < 0.6) {
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 40)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var d = this.jl_1.n(i_0);
        // Inline function 'kotlin.math.sin' call
        var x = t * 1.5 + d.hr_1;
        if (Math.sin(x) > -0.6) {
          this.sl(this.zq(14212336, 0.7 * (1 - this.nq_1)));
          c.br(d.er_1 * w, y0 + d.fr_1 * (g - y0) * 0.7, d.er_1 * w + 5, y0 + d.fr_1 * (g - y0) * 0.7 + 5, this.hl_1);
        }
      }
       while (inductionVariable_0 <= 40);
  }
  var f = (this.mq_1 - this.gq_1) / (this.hq_1 - this.gq_1);
  var day = 0.0 <= f ? f <= 1.0 : false;
  var q = day ? f : (this.mq_1 - this.hq_1 + 24) % 24 / (24 - this.hq_1 + this.gq_1);
  var ox = w * (0.1 + 0.8 * q);
  var tmp_0 = g - 130;
  // Inline function 'kotlin.math.sin' call
  var x_0 = q * 3.141592653589793;
  var oy = tmp_0 - Math.sin(x_0) * (g - y0 - 230);
  this.sl(day ? this.lr(15777888, 15761472, this.oq_1) : -4933432);
  var r = px * 6;
  c.br(ox - r, oy - r * 0.6, ox + r, oy + r * 0.6, this.hl_1);
  c.br(ox - r * 0.6, oy - r, ox + r * 0.6, oy + r, this.hl_1);
  if (!day) {
    this.sl(-7696476);
    c.br(ox - px * 2, oy - px * 3, ox, oy - px, this.hl_1);
    c.br(ox + px, oy + px, ox + px * 3, oy + px * 3, this.hl_1);
  }
  var inductionVariable_1 = 0;
  if (inductionVariable_1 <= 1)
    do {
      var l = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      var st = px * (6 - imul_0(l, 2) | 0);
      this.sl(this.lr(this.lr(1053738, 2774116, this.nq_1 * 0.8), 0, l * 0.35));
      var x_1 = -(this.ow_1 * (0.12 + 0.14 * l) % st);
      // Inline function 'kotlin.math.floor' call
      var x_2 = this.ow_1 * (0.12 + 0.14 * l) / st;
      var tmp$ret$3 = Math.floor(x_2);
      var i_1 = numberToInt(tmp$ret$3);
      while (x_1 < w + st) {
        var tmp_1;
        if (l === 0) {
          // Inline function 'kotlin.mod' call
          var r_0 = i_1 * 0.083 % 2.0;
          var tmp_2;
          var tmp_3;
          if (!(r_0 === 0.0)) {
            // Inline function 'kotlin.math.sign' call
            var tmp_4 = sign(r_0);
            // Inline function 'kotlin.math.sign' call
            tmp_3 = !(tmp_4 === sign(2.0));
          } else {
            tmp_3 = false;
          }
          if (tmp_3) {
            tmp_2 = r_0 + 2.0;
          } else {
            tmp_2 = r_0;
          }
          // Inline function 'kotlin.math.abs' call
          var x_3 = tmp_2 - 1.0;
          var tmp_5 = 150 + 150 * Math.abs(x_3);
          // Inline function 'kotlin.mod' call
          var r_1 = i_1 * 0.13 % 2.0;
          var tmp_6;
          var tmp_7;
          if (!(r_1 === 0.0)) {
            // Inline function 'kotlin.math.sign' call
            var tmp_8 = sign(r_1);
            // Inline function 'kotlin.math.sign' call
            tmp_7 = !(tmp_8 === sign(2.0));
          } else {
            tmp_7 = false;
          }
          if (tmp_7) {
            tmp_6 = r_1 + 2.0;
          } else {
            tmp_6 = r_1;
          }
          // Inline function 'kotlin.math.abs' call
          var x_4 = tmp_6 - 1.0;
          tmp_1 = tmp_5 + 70 * Math.abs(x_4);
        } else {
          // Inline function 'kotlin.math.sin' call
          var x_5 = i_1 * 0.34;
          var tmp_9 = 60 + 42 * Math.sin(x_5);
          // Inline function 'kotlin.math.sin' call
          var x_6 = i_1 * 0.13;
          tmp_1 = tmp_9 + 22 * Math.sin(x_6);
        }
        var hh = tmp_1;
        var tmp_10 = x_1;
        // Inline function 'kotlin.math.floor' call
        var x_7 = hh / px;
        var tmp$ret$14 = Math.floor(x_7);
        c.br(tmp_10, g - tmp$ret$14 * px - 40, x_1 + st + 1, g + 4, this.hl_1);
        x_1 = x_1 + st;
        i_1 = i_1 + 1 | 0;
      }
    }
     while (inductionVariable_1 <= 1);
  this.ow_1 = this.ow_1 + 210 * this.za_1;
  var hx = w * 0.28;
  var at = this.ow_1 + hx;
  // Inline function 'kotlin.math.floor' call
  var x_8 = at / s;
  var tmp$ret$15 = Math.floor(x_8);
  var i0 = numberToInt(tmp$ret$15);
  var tmp_11;
  if (-this.pw_1 < 1.0) {
    // Inline function 'kotlin.math.floor' call
    var x_9 = at / s;
    var tmp$ret$16 = Math.floor(x_9);
    tmp_11 = !(thing(this, numberToInt(tmp$ret$16)) === 1);
  } else {
    tmp_11 = false;
  }
  var ground = tmp_11;
  // Inline function 'kotlin.math.floor' call
  var x_10 = (at + s * 0.75) / s;
  var tmp$ret$17 = Math.floor(x_10);
  var ahead = thing(this, numberToInt(tmp$ret$17));
  if (this.pw_1 >= 0.0 && !(ahead === 0) && this.qw_1 === 0.0)
    this.qw_1 = -s * 9.6;
  if (!(this.qw_1 === 0.0) || !ground) {
    this.qw_1 = this.qw_1 + s * 27.0 * this.za_1;
    this.pw_1 = this.pw_1 + this.qw_1 * this.za_1;
    if (this.pw_1 >= 0.0 && this.qw_1 > 0) {
      this.pw_1 = 0.0;
      this.qw_1 = 0.0;
    }
  }
  // Inline function 'kotlin.math.floor' call
  var x_11 = this.ow_1 / s;
  var tmp$ret$18 = Math.floor(x_11);
  var i_2 = {_v: numberToInt(tmp$ret$18)};
  while (i_2._v * s - this.ow_1 < w + s) {
    var x_12 = i_2._v * s - this.ow_1;
    var k = thing(this, i_2._v);
    if (!(k === 1)) {
      this.sl(this.lr(1709072, 4862498, this.nq_1 * 0.7));
      c.br(x_12, g, x_12 + s + 1, h + 40, this.hl_1);
      this.sl(this.lr(1849892, 4164168, this.nq_1 * 0.8));
      c.br(x_12, g, x_12 + s + 1, g + px * 2, this.hl_1);
      this.sl(this.lr(1051658, 3351066, this.nq_1));
      c.br(x_12 + px * 2, g + px * 4, x_12 + px * 4, g + px * 5, this.hl_1);
      c.br(x_12 + px * 6, g + px * 7, x_12 + px * 8, g + px * 8, this.hl_1);
      if ((i_2._v % 4 | 0) === 0) {
        this.tw(c, this.nw_1, x_12, g - px * 3, px, this.lr(1849892, 4164168, this.nq_1 * 0.8));
      }
    }
    if (k === 2) {
      this.sl(-10864096);
      c.br(x_12 + px, g - px * 7, x_12 + px * 8, g, this.hl_1);
      this.ql(-5736388, px * 0.8);
      c.br(x_12 + px * 1.5, g - px * 6.5, x_12 + px * 7.5, g - px * 0.5, this.hl_1);
      c.dl(x_12 + px * 2, g - px * 6, x_12 + px * 7, g - px, this.hl_1);
    }
    if (k === 3) {
      this.tw(c, this.mw_1, x_12 - px * 0.5, g - px * (6 + ((numberToInt(t * 4) % 2 | 0) === 0 ? 0.6 : 0.0)), px, 10510536);
    }
    if (!(k === 0) || (i_2._v % 5 | 0) === 2) {
      var cy = g - s * (!(k === 0) ? 2.5 : 1.2);
      if (!this.sw_1.z(i_2._v)) {
        var tmp_12;
        if (i_2._v === i0) {
          // Inline function 'kotlin.math.abs' call
          var x_13 = g + this.pw_1 - s * 0.7 - cy;
          tmp_12 = Math.abs(x_13) < s * 1.1;
        } else {
          tmp_12 = false;
        }
        if (tmp_12) {
          this.sw_1.e(i_2._v);
          this.rw_1 = this.rw_1 + 1 | 0;
          this.zx(x_12 + s / 2, cy, 8, 160.0, 5.0, new Int32Array([15253600]));
          if (this.sw_1.j() > 60) {
            removeAll_0(this.sw_1, RetroScenes$quest$lambda(i_2));
          }
        } else {
          // Inline function 'kotlin.math.cos' call
          var x_14 = t * 3 + i_2._v;
          // Inline function 'kotlin.math.abs' call
          var x_15 = Math.cos(x_14);
          var sq = Math.abs(x_15) * px * 2 + px * 0.5;
          this.sl(-2578368);
          c.br(x_12 + s / 2 - sq, cy - px * 2.5, x_12 + s / 2 + sq, cy + px * 2.5, this.hl_1);
        }
      }
    }
    i_2._v = i_2._v + 1 | 0;
  }
  var fr = !(this.qw_1 === 0.0) ? 0 : numberToInt(this.ow_1 / 46) % 2 | 0;
  var x_16 = hx - px * 6;
  var y = g + this.pw_1 - px * 12;
  // Inline function 'kotlin.math.max' call
  var b_0 = this.nq_1;
  var b_1 = Math.max(0.55, b_0);
  this.tw(c, this.lw_1[fr], x_16, y, px, this.lr(0, 13125694, b_1));
  this.tw(c, this.jw_1[fr], x_16, y, px, this.lr(0, 5929160, b_1));
  this.tw(c, this.kw_1, x_16, y, px, this.lr(0, 14198912, b_1));
  this.sl(this.lr(0, 5929160, b_1));
  c.br(x_16 + px * 3, y + px * 6.9, x_16 + px * 9, y + px * 8, this.hl_1);
  this.ay(c, 300.0);
  score(this, c, format('COINS %03d', [this.rw_1 % 1000 | 0]), w, h);
};
protoOf(RetroScenes).nx = function (scene, act, x, y, w, h, t) {
  switch (scene) {
    case 12:
      if (act === 0) {
        this.xu_1 = coerceIn(x, 60.0, w - 60);
        this.yu_1 = 0.0;
        var inductionVariable = -1;
        if (inductionVariable <= 1)
          do {
            var d = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            this.av_1.e(new PointF(this.wu_1 + imul_0(d, 34), h - 230));
          }
           while (inductionVariable <= 1);
      }

      break;
    case 13:
      if (act === 0 && !(this.gv_1 == null)) {
        var cx = coerceIn_1(numberToInt((x - this.lv_1) / this.nv_1), 1, this.cv_1 - 2 | 0);
        var cy = coerceIn_1(numberToInt((y - this.mv_1) / this.nv_1), 1, this.dv_1 - 2 | 0);
        var best = null;
        var inductionVariable_0 = 1;
        var last = this.dv_1 - 1 | 0;
        if (inductionVariable_0 < last)
          do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var inductionVariable_1 = 1;
            var last_0 = this.cv_1 - 1 | 0;
            if (inductionVariable_1 < last_0)
              do {
                var i = inductionVariable_1;
                inductionVariable_1 = inductionVariable_1 + 1 | 0;
                if (!this.ev_1[j][i] && (best == null || (abs_0(i - cx | 0) + abs_0(j - cy | 0) | 0) < (abs_0(best.g1k_1 - cx | 0) + abs_0(best.h1k_1 - cy | 0) | 0)))
                  best = new Point(i, j);
              }
               while (inductionVariable_1 < last_0);
          }
           while (inductionVariable_0 < last);
        this.jv_1 = best;
      }

      break;
    case 14:
      if (act === 0) {
        this.hw_1 = true;
        this.dw_1 = 0;
      }

      break;
    case 15:
      if (act === 0 && this.pw_1 > -40.0)
        this.qw_1 = -(h > 1700 ? 88.0 : 64.0) * 11.0;
      break;
    default:
      protoOf(DayScenes).nx.call(this, scene, act, x, y, w, h, t);
      break;
  }
};
function Info(name, group, tint, about, touch, outdoor) {
  touch = touch === VOID ? 0 : touch;
  outdoor = outdoor === VOID ? false : outdoor;
  this.g13_1 = name;
  this.h13_1 = group;
  this.i13_1 = tint;
  this.j13_1 = about;
  this.k13_1 = touch;
  this.l13_1 = outdoor;
}
function MyApp(scene, name, pkg, link) {
  this.ge_1 = scene;
  this.he_1 = name;
  this.ie_1 = pkg;
  this.je_1 = link;
}
function Scenes() {
  Scenes_instance = this;
  this.kc_1 = 0;
  this.lc_1 = 1;
  this.mc_1 = 2;
  this.nc_1 = listOf_0(['Calm', 'Touch to play', 'Reacts to your phone', 'Follows the real time', 'Retro games', 'My apps', 'My pictures', 'Computer desktops']);
  this.oc_1 = listOf_0([new Info('Lighthouse', 0, 14251167, 'A paper sea and a turning lamp', VOID, true), new Info('Cosmos', 0, 14067315, 'Planets circling a small sun'), new Info('Snowy night', 0, 9285840, 'A cabin with string lights', VOID, true), new Info('Deep sea', 0, 6929840, 'Glowing jellyfish'), new Info('Live weather', 3, 9417929, 'Whatever the sky is doing outside'), new Info('Seasons', 3, 13081195, 'One tree, changing through the year', VOID, true), new Info('Clock only', 0, 12169662, 'Uses the least battery'), new Info('Koi pond', 1, 14256730, 'Tap to feed the fish', 1), new Info('theZen', 5, 12033914, 'Rake the sand with your finger', 2), new Info('Bubbles', 1, 8370392, 'Pop them, or drag to blow more', 2), new Info('Star maker', 1, 11121888, 'Tap to draw your own constellations', 1), new Info('Night cat', 1, 10208378, 'Watches your finger, likes being petted', 2), new Info('Star blaster', 4, 8116367, 'Tap to fly there and fire', 1), new Info('Maze runner', 4, 14727246, 'Tap to drop a treat in the maze', 1), new Info('Block stack', 4, 9341920, 'Plays itself. Tap to drop', 1), new Info('Pixel quest', 4, 14256746, 'Day and night match yours. Tap to jump', 1), new Info('Valley', 3, 13212270, 'Real sunrise and sunset. Drag to move time', 2, true), new Info('City', 3, 9413584, 'Lights and traffic by the hour. Drag to move time', 2, true), new Info('Lantern messages', 2, 14719578, 'Each waiting notification is a lantern. Tap one to open it', 1), new Info('Firefly jar', 2, 12896602, 'Fuller jar, fuller battery. Tap to scatter them', 1), new Info('Marbles', 2, 8366304, 'Tilt your phone to roll them', 1), new Info('Snow globe', 2, 10469596, 'Shake your phone or tap it', 1), new Info('Hourglass', 3, 14069358, 'Runs out as the hour does'), new Info('ZeeT', 5, 12607720, 'Counts your waiting ZeeT notifications', 1), new Info('Pokedex', 5, 14178914, 'A little pixel buddy lives inside', 1), new Info('AlarmMEing', 5, 14200928, 'Your real next alarm, and the rabbit', 1), new Info('Head show', 6, 14256808, 'Your faces on dancing bodies', 1), new Info('My photo', 6, 12169662, 'Any picture of yours, slowly drifting'), new Info('Window desktop', 7, 7317720, 'Start bar, windows and bouncing cards'), new Info('Dock desktop', 7, 11569872, 'Menu bar, glass widgets and a dock'), new Info('Terminal desktop', 7, 8112266, 'A terminal showing your real phone stats'), new Info('My video', 6, 12169662, 'Any video of yours, looping without sound')]);
  var tmp = this;
  // Inline function 'kotlin.collections.map' call
  var this_0 = this.oc_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var tmp$ret$2 = item.g13_1;
    destination.e(tmp$ret$2);
  }
  tmp.pc_1 = destination;
  var tmp_0 = this;
  var tmp_1 = 0;
  var tmp_2 = this.oc_1.j();
  var tmp_3 = new Int32Array(tmp_2);
  while (tmp_1 < tmp_2) {
    var tmp_4 = tmp_1;
    tmp_3[tmp_4] = Scenes_getInstance().oc_1.n(tmp_4).i13_1;
    tmp_1 = tmp_1 + 1 | 0;
  }
  tmp_0.qc_1 = tmp_3;
  this.rc_1 = 2;
  this.sc_1 = 4;
  this.tc_1 = 5;
  this.uc_1 = 6;
  this.vc_1 = 7;
  this.wc_1 = 8;
  this.xc_1 = 9;
  this.yc_1 = 10;
  this.zc_1 = 11;
  this.ad_1 = 12;
  this.bd_1 = 13;
  this.cd_1 = 14;
  this.dd_1 = 15;
  this.ed_1 = 16;
  this.fd_1 = 17;
  this.gd_1 = 18;
  this.hd_1 = 19;
  this.id_1 = 20;
  this.jd_1 = 21;
  this.kd_1 = 22;
  this.ld_1 = 23;
  this.md_1 = 24;
  this.nd_1 = 25;
  this.od_1 = 26;
  this.pd_1 = 27;
  this.qd_1 = 28;
  this.rd_1 = 29;
  this.sd_1 = 30;
  this.td_1 = 31;
  this.ud_1 = listOf_0(['None', 'Live weather', 'Rain', 'Snow', 'Thunderstorm', 'Fog', 'Wind and leaves', 'Fireflies', 'Clouds']);
  this.vd_1 = listOf_0(['Scene colors', 'Ember', 'Forest', 'Ice', 'Violet', 'Gold', 'Moonlight grey', 'Night red']);
  var tmp_5 = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp_5.wd_1 = new Int32Array([0, 14708794, 7319674, 8369884, 10650848, 14069333, 11842748, 12595240]);
  this.xd_1 = listOf_0(['Automatic', 'Winter', 'Spring', 'Summer', 'Autumn', 'Christmas', 'Halloween', 'Fireworks']);
  this.yd_1 = 1;
  this.zd_1 = 2;
  this.ae_1 = 3;
  this.be_1 = 4;
  this.ce_1 = 5;
  this.de_1 = 6;
  this.ee_1 = 7;
  this.fe_1 = listOf_0([new MyApp(23, 'ZeeT', 'com.cak3d.zeet', 'https://zeetchat.vercel.app'), new MyApp(8, 'theZen', null, 'https://thezen.vercel.app'), new MyApp(24, 'Pokedex', 'io.github.realcak3d.pokedex', 'https://github.com/real-CAK3D/Pokedex/releases/latest'), new MyApp(25, 'AlarmMEing', 'com.alarmmeing.app', 'https://github.com/real-CAK3D/AlarmMEing/releases/latest')]);
}
protoOf(Scenes).v1f = function (month, day, south) {
  var tmp;
  if (month === 12 && (1 <= day ? day <= 30 : false)) {
    tmp = 5;
  } else if (month === 10 && day >= 20) {
    tmp = 6;
  } else if (month === 12 && day === 31 || (month === 1 && day === 1) || (month === 7 && day === 4)) {
    tmp = 7;
  } else {
    var q = (((month % 12 | 0) / 3 | 0) + (south ? 2 : 0) | 0) % 4 | 0;
    tmp = q + 1 | 0;
  }
  return tmp;
};
protoOf(Scenes).r13 = function (ms) {
  // Inline function 'kotlin.Long.div' call
  return (toNumber(ms) / 8.64E7 - 10962.76) / 29.530588 % 1.0;
};
var Scenes_instance;
function Scenes_getInstance() {
  if (Scenes_instance == null)
    new Scenes();
  return Scenes_instance;
}
function Dot(x, y, z, k) {
  this.er_1 = x;
  this.fr_1 = y;
  this.gr_1 = z;
  this.hr_1 = k;
}
function tones($this, a) {
  var tmp = 0;
  var tmp_0 = a.length;
  var tmp_1 = new Int32Array(tmp_0);
  while (tmp < tmp_0) {
    var tmp_2 = tmp;
    tmp_1[tmp_2] = $this.x10(a[tmp_2]);
    tmp = tmp + 1 | 0;
  }
  return tmp_1;
}
function Companion_14() {
  this.j1k_1 = 6.2831855;
}
var Companion_instance_14;
function Companion_getInstance_14() {
  return Companion_instance_14;
}
function tone$ch(v, x, k) {
  return coerceIn_1(numberToInt(x * v * k), 0, 255);
}
function mix$ch($x, $k, $y, s) {
  return numberToInt(($x >> s & 255) * (1 - $k) + ($y >> s & 255) * $k) << s;
}
function Pen() {
  this.hl_1 = new Paint(1);
  this.il_1 = new Path();
  var tmp = this;
  // Inline function 'kotlin.let' call
  var r = new Random_1(new Long(7, 0));
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(110);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 110)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$6 = new Dot(r.l12(), r.l12(), r.l12(), r.l12() * 6.2831855);
      list.e(tmp$ret$6);
    }
     while (inductionVariable < 110);
  tmp.jl_1 = list;
  this.kl_1 = 1.0;
  this.ll_1 = 0;
  var tmp_0 = this;
  // Inline function 'kotlin.floatArrayOf' call
  tmp_0.ml_1 = new Float32Array([1.0, 1.0, 1.0]);
  this.nl_1 = -1.0;
  this.ol_1 = new RectF();
  this.pl_1 = new Paint(3);
}
protoOf(Pen).x10 = function (c) {
  var r = (c >> 16 & 255) * 1.0;
  var g = (c >> 8 & 255) * 1.0;
  var b = (c & 255) * 1.0;
  if (!(this.ll_1 === 0)) {
    var l = (r * 0.3 + g * 0.59 + b * 0.11) / 255.0;
    var k = 0.85;
    r = r * (1 - k) + (this.ll_1 >> 16 & 255) * l * k;
    g = g * (1 - k) + (this.ll_1 >> 8 & 255) * l * k;
    b = b * (1 - k) + (this.ll_1 & 255) * l * k;
  }
  var v = this.kl_1 * 0.82;
  return c & -16777216 | tone$ch(v, r, this.ml_1[0]) << 16 | tone$ch(v, g, this.ml_1[1]) << 8 | tone$ch(v, b, this.ml_1[2]);
};
protoOf(Pen).ar = function (x, y, r, a, b, m) {
  return RadialGradient_init_$Create$(x, y, r, this.x10(a), this.x10(b), m);
};
protoOf(Pen).y10 = function (x, y, r, a, f, m) {
  return new RadialGradient(x, y, r, tones(this, a), f, m);
};
protoOf(Pen).z10 = function (x, y, x2, y2, a, b, m) {
  return LinearGradient_init_$Create$(x, y, x2, y2, this.x10(a), this.x10(b), m);
};
protoOf(Pen).a11 = function (x, y, x2, y2, a, f, m) {
  return new LinearGradient(x, y, x2, y2, tones(this, a), f, m);
};
protoOf(Pen).zq = function (color, alpha) {
  return color & 16777215 | numberToInt(coerceIn(alpha, 0.0, 1.0) * 255) << 24;
};
protoOf(Pen).sl = function (color) {
  this.hl_1.pk_1 = null;
  this.hl_1.nk_1 = Style_FILL_getInstance();
  this.hl_1.ok_1 = this.x10(color);
};
protoOf(Pen).ql = function (color, width) {
  this.hl_1.pk_1 = null;
  this.hl_1.nk_1 = Style_STROKE_getInstance();
  this.hl_1.qk_1 = width;
  this.hl_1.ok_1 = this.x10(color);
  this.hl_1.rk_1 = Cap_ROUND_getInstance();
  this.hl_1.sk_1 = Join_ROUND_getInstance();
};
protoOf(Pen).cr = function (c, x, y, r, color, alpha) {
  if (r <= 0.0 || alpha <= 0.0)
    return Unit_instance;
  this.sl(-1);
  this.hl_1.pk_1 = this.ar(x, y, r, this.zq(color, alpha), this.zq(color, 0.0), TileMode_CLAMP_getInstance());
  c.gl(x, y, r, this.hl_1);
  this.hl_1.pk_1 = null;
};
protoOf(Pen).lr = function (x, y, k) {
  return -16777216 | mix$ch(x, k, y, 16) | mix$ch(x, k, y, 8) | mix$ch(x, k, y, 0);
};
protoOf(Pen).rl = function (c, build) {
  this.il_1.ex();
  build(this.il_1);
  c.fx(this.il_1, this.hl_1);
};
protoOf(Pen).xw = function (c, s, x, y, size, color, max, face, align) {
  this.sl(color);
  this.hl_1.tk_1 = face;
  this.hl_1.uk_1 = align;
  this.hl_1.vk_1 = size;
  var m = this.hl_1.zn(s);
  if (m > max)
    this.hl_1.vk_1 = size * max / m;
  c.t11(s, x, y, this.hl_1);
};
protoOf(Pen).xn = function (c, s, x, y, size, color, max, face, align, $super) {
  max = max === VOID ? 9999.0 : max;
  face = face === VOID ? Companion_getInstance_15().sn_1 : face;
  align = align === VOID ? Align_CENTER_getInstance() : align;
  var tmp;
  if ($super === VOID) {
    this.xw(c, s, x, y, size, color, max, face, align);
    tmp = Unit_instance;
  } else {
    tmp = $super.xw.call(this, c, s, x, y, size, color, max, face, align);
  }
  return tmp;
};
protoOf(Pen).b11 = function (k, alpha) {
  var v = coerceIn_1(numberToInt(this.kl_1 * k * 255), 0, 255);
  var tmp;
  if (this.ll_1 === 0) {
    tmp = Color_instance.k1k(v, v, v);
  } else {
    var q = this.lr(this.ll_1, 16777215, 0.25);
    tmp = Color_instance.k1k(imul_0(q >> 16 & 255, v) / 255 | 0, imul_0(q >> 8 & 255, v) / 255 | 0, imul_0(q & 255, v) / 255 | 0);
  }
  var tint = tmp;
  this.pl_1.wk_1 = new PorterDuffColorFilter(tint, Mode_MULTIPLY_getInstance());
  this.pl_1.q1i(coerceIn_1(numberToInt(alpha * 255), 0, 255));
  return this.pl_1;
};
protoOf(Pen).xq = function (k, alpha, $super) {
  alpha = alpha === VOID ? 1.0 : alpha;
  return $super === VOID ? this.b11(k, alpha) : $super.b11.call(this, k, alpha);
};
function Planet(orbit, r, rate, color, start) {
  this.l1k_1 = orbit;
  this.m1k_1 = r;
  this.n1k_1 = rate;
  this.o1k_1 = color;
  this.p1k_1 = start;
}
function planet($this, c, q, cx, cy, span, tilt, t) {
  var an = q.p1k_1 + t * q.n1k_1;
  var r = q.l1k_1 * span;
  // Inline function 'kotlin.math.cos' call
  var x = cx + Math.cos(an) * r;
  // Inline function 'kotlin.math.sin' call
  var y = cy + Math.sin(an) * r * tilt;
  // Inline function 'kotlin.math.sin' call
  var tmp$ret$2 = Math.sin(an);
  var size = q.m1k_1 * (1.0 + 0.18 * tmp$ret$2);
  var tmp0 = cx - x;
  // Inline function 'kotlin.math.hypot' call
  var y_0 = cy - y;
  var tmp$ret$3 = hypot(tmp0, y_0);
  var d = coerceAtLeast(tmp$ret$3, 1.0);
  var lx = x + (cx - x) / d * size * 0.7;
  var ly = y + (cy - y) / d * size * 0.7;
  var ringed = q.l1k_1 > 0.9;
  if (ringed) {
    $this.ql($this.zq(13218954, 0.75), 7.0);
    c.gx(x - size * 2.0, y - size * 0.55, x + size * 2.0, y + size * 0.55, 180.0, 180.0, false, $this.hl_1);
  }
  $this.sl(-1);
  $this.hl_1.pk_1 = $this.ar(lx, ly, size * 1.75, -16777216 | q.o1k_1, $this.lr(q.o1k_1, 328718, 0.9), TileMode_CLAMP_getInstance());
  c.gl(x, y, size, $this.hl_1);
  $this.hl_1.pk_1 = null;
  if (ringed) {
    $this.ql($this.zq(13218954, 0.9), 7.0);
    c.gx(x - size * 2.0, y - size * 0.55, x + size * 2.0, y + size * 0.55, 0.0, 180.0, false, $this.hl_1);
  }
  if (q.o1k_1 === 6003680) {
    $this.sl(-4606784);
    // Inline function 'kotlin.math.cos' call
    var x_0 = t * 1.6;
    var tmp = x + Math.cos(x_0) * 38.0;
    // Inline function 'kotlin.math.sin' call
    var x_1 = t * 1.6;
    var tmp$ret$5 = Math.sin(x_1);
    c.gl(tmp, y + tmp$ret$5 * 16.0, 5.0, $this.hl_1);
  }
}
function sleigh($this, c, x, y, ev) {
  c.wl();
  c.xl(x, y);
  var tmp = -7.0;
  // Inline function 'kotlin.math.cos' call
  var x_0 = ev * 3.141592653589793;
  var tmp$ret$0 = Math.cos(x_0);
  c.zl(tmp * tmp$ret$0);
  var inductionVariable = 0;
  if (inductionVariable <= 14)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      $this.sl($this.zq(16768928, (1 - i / 15.0) * 0.7));
      var tmp_0 = -75.0 - i * 19.0;
      // Inline function 'kotlin.math.sin' call
      var x_1 = ev * 50 + i * 1.9;
      var tmp$ret$1 = Math.sin(x_1);
      c.gl(tmp_0, 8.0 + tmp$ret$1 * (4 + i * 1.6), 3.6 - i * 0.18, $this.hl_1);
    }
     while (inductionVariable <= 14);
  $this.ql(-7570862, 2.5);
  c.dl(40.0, -10.0, 330.0, -14.0, $this.hl_1);
  $this.ql(-3561376, 5.0);
  $this.rl(c, BaseScenes$sleigh$lambda);
  c.dl(-40.0, 24.0, -40.0, 10.0, $this.hl_1);
  c.dl(26.0, 24.0, 26.0, 10.0, $this.hl_1);
  $this.sl(-9745877);
  c.tl(-68.0, -62.0, -14.0, 0.0, $this.hl_1);
  $this.sl(-5036486);
  $this.rl(c, BaseScenes$sleigh$lambda_0);
  $this.sl(-3722681);
  c.tl(-12.0, -46.0, 28.0, -2.0, $this.hl_1);
  $this.sl(-1522520);
  c.gl(12.0, -54.0, 11.0, $this.hl_1);
  $this.sl(-1446155);
  c.tl(4.0, -54.0, 26.0, -34.0, $this.hl_1);
  c.gl(-17.0, -70.0, 5.0, $this.hl_1);
  $this.sl(-3722681);
  $this.rl(c, BaseScenes$sleigh$lambda_1);
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 3)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      deer($this, c, 118.0 + i_0 * 68.0, -10.0 - i_0 * 2.0, ev * 75.0 + i_0 * 1.4, i_0 === 3);
    }
     while (inductionVariable_0 <= 3);
  c.bm();
}
function deer($this, c, x, y, k, lead) {
  var col = -6655152;
  // Inline function 'kotlin.math.sin' call
  var g = Math.sin(k) * 13.0;
  $this.ql(col, 5.0);
  c.dl(x - 16, y + 4, x - 24 - g, y + 28, $this.hl_1);
  c.dl(x - 12, y + 4, x - 12 + g, y + 28, $this.hl_1);
  c.dl(x + 13, y + 4, x + 14 - g, y + 28, $this.hl_1);
  c.dl(x + 17, y + 4, x + 27 + g, y + 27, $this.hl_1);
  $this.sl(col);
  c.tl(x - 23, y - 11, x + 22, y + 10, $this.hl_1);
  $this.ql(col, 9.0);
  c.dl(x + 17, y - 3, x + 27, y - 21, $this.hl_1);
  $this.sl(col);
  c.tl(x + 21, y - 31, x + 43, y - 17, $this.hl_1);
  $this.ql(-3559282, 2.5);
  c.dl(x + 27, y - 29, x + 21, y - 47, $this.hl_1);
  c.dl(x + 24, y - 39, x + 31, y - 48, $this.hl_1);
  c.dl(x + 23, y - 40, x + 14, y - 44, $this.hl_1);
  if (lead) {
    $this.cr(c, x + 44, y - 23, 26.0, 16726832, 0.9);
    $this.sl(-42419);
    c.gl(x + 43, y - 23, 4.5, $this.hl_1);
  }
}
function jellyfish($this, c, x0, y0, s, t, i) {
  var col = $this.n10_1[i];
  // Inline function 'kotlin.math.sin' call
  var x = t * 1.5;
  var beat = Math.sin(x);
  // Inline function 'kotlin.math.sin' call
  var x_0 = t * 0.17 + i;
  var x_1 = x0 + Math.sin(x_0) * 60.0;
  // Inline function 'kotlin.math.sin' call
  var x_2 = t * 0.23 + imul_0(i, 2);
  var y = y0 + Math.sin(x_2) * 55.0 - beat * 9.0 * s;
  var rx = (92.0 - 13.0 * beat) * s;
  var ry = (84.0 + 12.0 * beat) * s;
  c.wl();
  // Inline function 'kotlin.math.sin' call
  var x_3 = t * 0.3 + i;
  var tmp$ret$3 = Math.sin(x_3);
  c.am(tmp$ret$3 * 7.0, x_1, y);
  $this.cr(c, x_1, y - ry * 0.3, 210.0 * s, col, 0.2);
  var inductionVariable = -4;
  if (inductionVariable <= 4)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      $this.ql($this.zq(col, 0.55 - abs_0(k) * 0.05), ((k % 2 | 0) === 0 ? 4.5 : 2.4) * s);
      $this.rl(c, BaseScenes$jellyfish$lambda(x_1, k, rx, y, s, t));
    }
     while (inductionVariable <= 4);
  $this.sl(-1);
  var tmp = $this.hl_1;
  var tmp_0 = y - ry * 0.25;
  // Inline function 'kotlin.math.max' call
  var tmp_1 = Math.max(rx, ry) * 1.1;
  // Inline function 'kotlin.intArrayOf' call
  var tmp_2 = new Int32Array([$this.zq(col, 0.16), $this.zq(col, 0.3), $this.zq(col, 0.85)]);
  // Inline function 'kotlin.floatArrayOf' call
  var tmp$ret$6 = new Float32Array([0.0, 0.55, 1.0]);
  tmp.pk_1 = $this.y10(x_1, tmp_0, tmp_1, tmp_2, tmp$ret$6, TileMode_CLAMP_getInstance());
  $this.rl(c, BaseScenes$jellyfish$lambda_0(x_1, rx, y, ry, s));
  $this.hl_1.pk_1 = null;
  $this.ql($this.zq(col, 0.7), 2.6 * s);
  // Inline function 'kotlin.intArrayOf' call
  var indexedObject = new Int32Array([-1, 1]);
  var inductionVariable_0 = 0;
  var last = indexedObject.length;
  while (inductionVariable_0 < last) {
    var k_0 = indexedObject[inductionVariable_0];
    inductionVariable_0 = inductionVariable_0 + 1 | 0;
    c.tl(x_1 + k_0 * rx * 0.3 - 17 * s, y - ry * 0.62, x_1 + k_0 * rx * 0.3 + 17 * s, y - ry * 0.32, $this.hl_1);
  }
  c.bm();
}
function sam$kotlin_Comparator$0_2(function_0) {
  this.q1k_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_2).m7 = function (a, b) {
  return this.q1k_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_2).compare = function (a, b) {
  return this.m7(a, b);
};
protoOf(sam$kotlin_Comparator$0_2).r1 = function () {
  return this.q1k_1;
};
protoOf(sam$kotlin_Comparator$0_2).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.r1(), other.r1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_2).hashCode = function () {
  return hashCode_0(this.r1());
};
function BaseScenes$lighthouse$lambda($x, $lampY, $s, $len, $spread) {
  return function ($this$shape) {
    $this$shape.in($x, $lampY - 14 * $s);
    $this$shape.nn($x + $len, $lampY - $spread);
    $this$shape.nn($x + $len, $lampY + $spread);
    $this$shape.nn($x, $lampY + 14 * $s);
    $this$shape.ln();
    return Unit_instance;
  };
}
function lighthouse$half(half0, half1, y0, base, y) {
  return half0 + (half1 - half0) * (y - y0) / (base + 40 - y0);
}
function BaseScenes$lighthouse$lambda_0($x, $ya, $s, $yb, $half0, $half1, $y0, $base) {
  return function ($this$shape) {
    $this$shape.in($x - lighthouse$half($half0, $half1, $y0, $base, $ya), $ya);
    $this$shape.kn($x, $ya + 16 * $s, $x + lighthouse$half($half0, $half1, $y0, $base, $ya), $ya);
    $this$shape.nn($x + lighthouse$half($half0, $half1, $y0, $base, $yb), $yb);
    $this$shape.kn($x, $yb + 16 * $s, $x - lighthouse$half($half0, $half1, $y0, $base, $yb), $yb);
    $this$shape.ln();
    return Unit_instance;
  };
}
function BaseScenes$lighthouse$lambda_1($x, $s, $lampY) {
  return function ($this$shape) {
    $this$shape.in($x - 88 * $s, $lampY + 40 * $s);
    $this$shape.nn($x + 88 * $s, $lampY + 40 * $s);
    $this$shape.nn($x + 60 * $s, $lampY + 68 * $s);
    $this$shape.nn($x - 60 * $s, $lampY + 68 * $s);
    $this$shape.ln();
    return Unit_instance;
  };
}
function BaseScenes$lighthouse$lambda_2($x, $s, $lampY) {
  return function ($this$shape) {
    $this$shape.in($x - 66 * $s, $lampY - 40 * $s);
    $this$shape.kn($x - 42 * $s, $lampY - 98 * $s, $x, $lampY - 112 * $s);
    $this$shape.kn($x + 42 * $s, $lampY - 98 * $s, $x + 66 * $s, $lampY - 40 * $s);
    $this$shape.ln();
    return Unit_instance;
  };
}
function BaseScenes$lighthouse$lambda_3($this$shape) {
  $this$shape.in(-48.0, -28.0);
  $this$shape.nn(0.0, -118.0);
  $this$shape.nn(0.0, -10.0);
  $this$shape.ln();
  return Unit_instance;
}
function BaseScenes$lighthouse$lambda_4($this$shape) {
  $this$shape.in(48.0, -28.0);
  $this$shape.nn(0.0, -118.0);
  $this$shape.nn(0.0, -10.0);
  $this$shape.ln();
  return Unit_instance;
}
function BaseScenes$lighthouse$lambda_5($this$shape) {
  $this$shape.in(-112.0, -42.0);
  $this$shape.nn(0.0, -8.0);
  $this$shape.nn(-62.0, 34.0);
  $this$shape.ln();
  return Unit_instance;
}
function BaseScenes$lighthouse$lambda_6($this$shape) {
  $this$shape.in(112.0, -42.0);
  $this$shape.nn(0.0, -8.0);
  $this$shape.nn(-62.0, 34.0);
  $this$shape.nn(62.0, 34.0);
  $this$shape.ln();
  return Unit_instance;
}
function BaseScenes$lighthouse$lambda_7($gx, $gy, $f) {
  return function ($this$shape) {
    $this$shape.in($gx - 40, $gy - $f);
    $this$shape.kn($gx - 16, $gy - 14 - $f / 2, $gx, $gy);
    $this$shape.kn($gx + 16, $gy - 14 - $f / 2, $gx + 40, $gy - $f);
    return Unit_instance;
  };
}
function BaseScenes$cosmos$lambda($t) {
  return function (a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    // Inline function 'kotlin.math.sin' call
    var x = a.p1k_1 + $t * a.n1k_1;
    var tmp = Math.sin(x);
    // Inline function 'kotlin.math.sin' call
    var x_0 = b.p1k_1 + $t * b.n1k_1;
    var tmp$ret$3 = Math.sin(x_0);
    return compareValues(tmp, tmp$ret$3);
  };
}
function BaseScenes$pine$lambda($x, $hw, $b, $tip) {
  return function ($this$shape) {
    $this$shape.in($x - $hw, $b);
    $this$shape.nn($x, $tip);
    $this$shape.nn($x + $hw, $b);
    $this$shape.ln();
    return Unit_instance;
  };
}
function BaseScenes$pine$lambda_0($x, $hw, $tip, $s) {
  return function ($this$shape) {
    $this$shape.in($x - $hw * 0.42, $tip + 37 * $s);
    $this$shape.nn($x, $tip);
    $this$shape.nn($x + $hw * 0.42, $tip + 37 * $s);
    $this$shape.nn($x + $hw * 0.14, $tip + 28 * $s);
    $this$shape.nn($x - $hw * 0.1, $tip + 40 * $s);
    $this$shape.ln();
    return Unit_instance;
  };
}
function BaseScenes$cabin$lambda($x, $y) {
  return function ($this$shape) {
    $this$shape.in($x - 130, $y - 92);
    $this$shape.nn($x, $y - 205);
    $this$shape.nn($x + 130, $y - 92);
    $this$shape.nn($x + 104, $y - 92);
    $this$shape.nn($x, $y - 178);
    $this$shape.nn($x - 104, $y - 92);
    $this$shape.ln();
    return Unit_instance;
  };
}
function BaseScenes$cabin$lambda_0($x, $y) {
  return function ($this$shape) {
    $this$shape.in($x - 104, $y - 92);
    $this$shape.nn($x, $y - 178);
    $this$shape.nn($x + 104, $y - 92);
    $this$shape.ln();
    return Unit_instance;
  };
}
function BaseScenes$sleigh$lambda($this$shape) {
  $this$shape.in(-66.0, 24.0);
  $this$shape.nn(44.0, 24.0);
  $this$shape.kn(68.0, 22.0, 64.0, 0.0);
  return Unit_instance;
}
function BaseScenes$sleigh$lambda_0($this$shape) {
  $this$shape.in(-70.0, -32.0);
  $this$shape.kn(-64.0, 14.0, -40.0, 14.0);
  $this$shape.nn(32.0, 14.0);
  $this$shape.kn(54.0, 6.0, 50.0, -20.0);
  $this$shape.kn(26.0, -4.0, 0.0, -10.0);
  $this$shape.kn(-46.0, -8.0, -70.0, -32.0);
  $this$shape.ln();
  return Unit_instance;
}
function BaseScenes$sleigh$lambda_1($this$shape) {
  $this$shape.in(0.0, -59.0);
  $this$shape.nn(-17.0, -72.0);
  $this$shape.kn(12.0, -80.0, 24.0, -59.0);
  $this$shape.ln();
  return Unit_instance;
}
function BaseScenes$sea$lambda($x, $y, $tail) {
  return function ($this$shape) {
    $this$shape.in($x + 11, $y);
    $this$shape.nn($x + 28, $y - 8 + $tail);
    $this$shape.nn($x + 28, $y + 8 + $tail);
    $this$shape.ln();
    return Unit_instance;
  };
}
function BaseScenes$jellyfish$lambda($x, $k, $rx, $y, $s, $t) {
  return function ($this$shape) {
    var sx = $x + $k / 4.6 * $rx;
    $this$shape.in(sx, $y);
    var len = (250.0 - abs_0($k) * 17.0) * $s;
    var inductionVariable = 1;
    var tmp;
    if (inductionVariable <= 12) {
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var q = j / 12.0;
        var tmp_0 = sx * (1 - q * 0.25) + $x * q * 0.25;
        // Inline function 'kotlin.math.sin' call
        var x = $t * 1.5 - q * 5.0 + $k * 0.5;
        var tmp$ret$0 = Math.sin(x);
        $this$shape.nn(tmp_0 + tmp$ret$0 * 24.0 * q * $s, $y + q * len);
      }
       while (inductionVariable <= 12);
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function BaseScenes$jellyfish$lambda_0($x, $rx, $y, $ry, $s) {
  return function ($this$shape) {
    $this$shape.in($x - $rx, $y);
    $this$shape.jn($x - $rx, $y - $ry * 1.35, $x + $rx, $y - $ry * 1.35, $x + $rx, $y);
    var inductionVariable = 0;
    var tmp;
    if (inductionVariable <= 4) {
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a1 = $x + $rx - (j + 1 | 0) * $rx * 0.4;
        $this$shape.kn(a1 + $rx * 0.2, $y + 17.0 * $s, a1, $y);
      }
       while (inductionVariable <= 4);
      tmp = Unit_instance;
    }
    $this$shape.ln();
    return Unit_instance;
  };
}
function BaseScenes() {
  Pen.call(this);
  this.m10_1 = listOf_0([new Planet(0.24, 11.0, 0.62, 11049876, 1.0), new Planet(0.36, 19.0, 0.45, 14725236, 3.0), new Planet(0.49, 21.0, 0.34, 6003680, 5.2), new Planet(0.61, 15.0, 0.27, 13656639, 0.6), new Planet(0.77, 44.0, 0.16, 13607548, 2.4), new Planet(0.95, 34.0, 0.11, 14468236, 4.3)]);
  var tmp = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp.n10_1 = new Int32Array([8381396, 11832575, 16747723, 7320831]);
}
protoOf(BaseScenes).o10 = function (c, w, h, t, n, bottom) {
  var inductionVariable = 0;
  if (inductionVariable < n)
    $l$loop: do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var d = this.jl_1.n(i);
      if (this.ol_1.ox(d.er_1 * w, d.fr_1 * h * bottom))
        continue $l$loop;
      var tmp = 0.5 * d.gr_1;
      // Inline function 'kotlin.math.sin' call
      var x = t * (0.5 + d.gr_1) + d.hr_1;
      var tmp$ret$0 = Math.sin(x);
      this.sl(this.zq(16770802, 0.18 + tmp * (0.6 + 0.4 * tmp$ret$0)));
      c.gl(d.er_1 * w, d.fr_1 * h * bottom, 1.2 + 2.2 * d.gr_1, this.hl_1);
    }
     while (inductionVariable < n);
};
protoOf(BaseScenes).p10 = function (c, w, h, t, ev) {
  this.o10(c, w, h, t, 45, 0.7);
  // Inline function 'kotlin.math.min' call
  var b = h * 0.44;
  var tall = Math.min(760.0, b);
  var x = w * 0.68;
  var base = h - 210.0;
  var s = tall / 760.0;
  var top = base - tall;
  var lampY = top + 95.0 * s;
  var ang = t * 0.55;
  // Inline function 'kotlin.math.cos' call
  var reach = Math.cos(ang);
  // Inline function 'kotlin.math.sin' call
  // Inline function 'kotlin.math.max' call
  var b_0 = Math.sin(ang);
  // Inline function 'kotlin.math.pow' call
  var this_0 = Math.max(0.0, b_0);
  var facing = Math.pow(this_0, 6);
  // Inline function 'kotlin.intArrayOf' call
  var indexedObject = new Int32Array([-1, 1]);
  var inductionVariable = 0;
  var last = indexedObject.length;
  while (inductionVariable < last) {
    var dir = indexedObject[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var len = dir * reach * w * 0.95;
    // Inline function 'kotlin.math.abs' call
    var al = 0.1 + 0.32 * Math.abs(reach);
    this.sl(-1);
    this.hl_1.pk_1 = this.z10(x, 0.0, x + len + 0.1, 0.0, this.zq(16747723, al), this.zq(16747723, 0.0), TileMode_CLAMP_getInstance());
    var spread = 95.0 * s;
    this.rl(c, BaseScenes$lighthouse$lambda(x, lampY, s, len, spread));
  }
  this.hl_1.pk_1 = null;
  this.cr(c, x, lampY, (170.0 + 260.0 * facing) * s, 16739520, 0.35 + 0.4 * facing);
  var y0 = lampY + 62.0 * s;
  var half0 = 62.0 * s;
  var half1 = 96.0 * s;
  var bands = 6;
  var inductionVariable_0 = 0;
  if (inductionVariable_0 < bands)
    do {
      var i = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var ya = y0 + (base + 40 - y0) * i / bands;
      var yb = y0 + (base + 40 - y0) * (i + 1 | 0) / bands;
      var col = (i % 2 | 0) === 0 ? 10690623 : 9207692;
      this.sl(-1);
      var tmp = this.hl_1;
      var tmp_0 = x - half1;
      var tmp_1 = x + half1;
      // Inline function 'kotlin.intArrayOf' call
      var tmp_2 = new Int32Array([this.lr(col, 658466, 0.75), this.lr(col, 658466, 0.12), this.lr(col, 658466, 0.8)]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp$ret$8 = new Float32Array([0.0, 0.55, 1.0]);
      tmp.pk_1 = this.a11(tmp_0, 0.0, tmp_1, 0.0, tmp_2, tmp$ret$8, TileMode_CLAMP_getInstance());
      this.rl(c, BaseScenes$lighthouse$lambda_0(x, ya, s, yb, half0, half1, y0, base));
    }
     while (inductionVariable_0 < bands);
  this.hl_1.pk_1 = null;
  // Inline function 'kotlin.floatArrayOf' call
  var indexedObject_0 = new Float32Array([-8.0, 14.0, -12.0]);
  var inductionVariable_1 = 0;
  var last_0 = indexedObject_0.length;
  while (inductionVariable_1 < last_0) {
    var i_0 = inductionVariable_1;
    var dx = indexedObject_0[inductionVariable_1];
    inductionVariable_1 = inductionVariable_1 + 1 | 0;
    var wy = y0 + (85.0 + i_0 * 165.0) * s;
    this.sl(-15478);
    c.jr(x + dx * s - 11 * s, wy, x + dx * s + 11 * s, wy + 36 * s, 11 * s, 11 * s, this.hl_1);
  }
  this.sl(-13953984);
  this.rl(c, BaseScenes$lighthouse$lambda_1(x, s, lampY));
  this.sl(-17953);
  c.br(x - 42 * s, lampY - 42 * s, x + 42 * s, lampY + 36 * s, this.hl_1);
  this.ql(-11922888, 6 * s);
  var inductionVariable_2 = -1;
  if (inductionVariable_2 <= 1)
    do {
      var k = inductionVariable_2;
      inductionVariable_2 = inductionVariable_2 + 1 | 0;
      c.dl(x + imul_0(k, 38) * s, lampY - 42 * s, x + imul_0(k, 38) * s, lampY + 36 * s, this.hl_1);
    }
     while (inductionVariable_2 <= 1);
  this.ql(-4621675, 3 * s);
  c.dl(x - 90 * s, lampY + 12 * s, x + 90 * s, lampY + 12 * s, this.hl_1);
  var inductionVariable_3 = -4;
  if (inductionVariable_3 <= 4)
    do {
      var k_0 = inductionVariable_3;
      inductionVariable_3 = inductionVariable_3 + 1 | 0;
      c.dl(x + imul_0(k_0, 22) * s, lampY + 12 * s, x + imul_0(k_0, 22) * s, lampY + 38 * s, this.hl_1);
    }
     while (inductionVariable_3 <= 4);
  this.sl(-5037249);
  this.rl(c, BaseScenes$lighthouse$lambda_2(x, s, lampY));
  this.sl(-804954);
  c.gl(x, lampY - 116 * s, 9 * s, this.hl_1);
  this.q10(c, w, h, base - 25.0, t, 0.35, 0);
  var tmp_3 = w * 0.27;
  // Inline function 'kotlin.math.sin' call
  var x_0 = t * 0.11;
  var bx = tmp_3 + Math.sin(x_0) * w * 0.12;
  var tmp_4 = base + 32.0;
  // Inline function 'kotlin.math.sin' call
  var x_1 = t * 0.9;
  var by = tmp_4 + Math.sin(x_1) * 9.0;
  c.wl();
  c.xl(bx, by);
  // Inline function 'kotlin.math.sin' call
  var x_2 = t * 0.9 + 1.0;
  var tmp$ret$12 = Math.sin(x_2);
  c.zl(tmp$ret$12 * 4.0);
  this.sl(-4478536);
  this.rl(c, BaseScenes$lighthouse$lambda_3);
  this.sl(-3568721);
  this.rl(c, BaseScenes$lighthouse$lambda_4);
  this.sl(-8031857);
  this.rl(c, BaseScenes$lighthouse$lambda_5);
  this.sl(-3161909);
  this.rl(c, BaseScenes$lighthouse$lambda_6);
  var tmp_5 = -124.0;
  // Inline function 'kotlin.math.sin' call
  var x_3 = t * 3.1;
  var tmp$ret$13 = Math.sin(x_3);
  this.cr(c, 0.0, tmp_5, 58.0 + 6.0 * tmp$ret$13, 16763279, 0.8);
  c.bm();
  this.q10(c, w, h, base + 45.0, t, 0.55, 1);
  this.q10(c, w, h, base + 115.0, t, 0.8, 2);
  if (ev >= 0.0) {
    var inductionVariable_4 = 0;
    if (inductionVariable_4 <= 2)
      do {
        var i_1 = inductionVariable_4;
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        var gx = -160.0 + (w + 420.0) * ev - i_1 * 95.0;
        var tmp_6 = top - 40.0 + i_1 * 34.0;
        // Inline function 'kotlin.math.sin' call
        var x_4 = ev * 14.0 + i_1;
        var gy = tmp_6 + Math.sin(x_4) * 18.0;
        // Inline function 'kotlin.math.sin' call
        var x_5 = ev * 60.0 + i_1 * 1.3;
        var f = Math.sin(x_5) * 20.0;
        this.ql(-1450522, 5.0);
        this.rl(c, BaseScenes$lighthouse$lambda_7(gx, gy, f));
      }
       while (inductionVariable_4 <= 2);
  }
};
protoOf(BaseScenes).q10 = function (c, w, h, y, t, bright, seed) {
  this.il_1.ex();
  var len = 430.0 - seed * 30.0;
  var shift = t * (16.0 + seed * 9.0) * (seed === 1 ? -1 : 1) + seed * 170.0;
  var x = -30.0;
  while (x <= w + 30.0) {
    var q = (x + shift) / len;
    // Inline function 'kotlin.math.floor' call
    // Inline function 'kotlin.math.abs' call
    var x_0 = (q - Math.floor(q)) * 2.0 - 1.0;
    // Inline function 'kotlin.math.pow' call
    var this_0 = Math.abs(x_0);
    var v = Math.pow(this_0, 5);
    var tmp = y - v * (52.0 + seed * 10.0);
    // Inline function 'kotlin.math.sin' call
    var x_1 = t * 0.7 + seed;
    var yy = tmp + Math.sin(x_1) * 5.0;
    if (x === -30.0) {
      this.il_1.in(x, yy);
    } else {
      this.il_1.nn(x, yy);
    }
    x = x + 9.0;
  }
  this.il_1.nn(w + 30.0, h + 40.0);
  this.il_1.nn(-30.0, h + 40.0);
  this.il_1.ln();
  this.sl(-16777216);
  c.fx(this.il_1, this.hl_1);
  c.wl();
  c.q1b(this.il_1);
  var inductionVariable = 0;
  if (inductionVariable <= 2)
    do {
      var k = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      this.ql(this.zq(16743620, bright * (0.85 - k * 0.3)), 4.0 - k);
      c.wl();
      c.xl(0.0, k * 20.0);
      c.fx(this.il_1, this.hl_1);
      c.bm();
    }
     while (inductionVariable <= 2);
  c.bm();
};
protoOf(BaseScenes).r10 = function (c, w, h, t, ev) {
  this.o10(c, w, h, t, 100, 1.0);
  var cx = w / 2;
  var cy = h > 1700 ? h * 0.68 : h * 0.7;
  // Inline function 'kotlin.math.min' call
  var a = w * 0.49;
  var span = Math.min(a, 620.0);
  var tilt = 0.42;
  c.wl();
  c.am(-13.0, cx, cy);
  var _iterator__ex2g4s = this.m10_1.g();
  while (_iterator__ex2g4s.h()) {
    var q = _iterator__ex2g4s.i();
    var r = q.l1k_1 * span;
    this.ql(this.zq(9406136, 0.28), 1.8);
    c.tl(cx - r, cy - r * tilt, cx + r, cy + r * tilt, this.hl_1);
  }
  // Inline function 'kotlin.collections.sortedBy' call
  var this_0 = this.m10_1;
  // Inline function 'kotlin.comparisons.compareBy' call
  var tmp = BaseScenes$cosmos$lambda(t);
  var tmp$ret$2 = new sam$kotlin_Comparator$0_2(tmp);
  var front = sortedWith(this_0, tmp$ret$2);
  var _iterator__ex2g4s_0 = front.g();
  while (_iterator__ex2g4s_0.h()) {
    var q_0 = _iterator__ex2g4s_0.i();
    // Inline function 'kotlin.math.sin' call
    var x = q_0.p1k_1 + t * q_0.n1k_1;
    if (Math.sin(x) < 0) {
      planet(this, c, q_0, cx, cy, span, tilt, t);
    }
  }
  // Inline function 'kotlin.math.sin' call
  var x_0 = t * 1.3;
  var tmp$ret$4 = Math.sin(x_0);
  this.cr(c, cx, cy, 150.0 + 8.0 * tmp$ret$4, 16753229, 0.55);
  this.sl(-1);
  this.hl_1.pk_1 = this.ar(cx, cy, 48.0, -5698, -1013195, TileMode_CLAMP_getInstance());
  c.gl(cx, cy, 46.0, this.hl_1);
  this.hl_1.pk_1 = null;
  var _iterator__ex2g4s_1 = front.g();
  while (_iterator__ex2g4s_1.h()) {
    var q_1 = _iterator__ex2g4s_1.i();
    // Inline function 'kotlin.math.sin' call
    var x_1 = q_1.p1k_1 + t * q_1.n1k_1;
    if (Math.sin(x_1) >= 0) {
      planet(this, c, q_1, cx, cy, span, tilt, t);
    }
  }
  c.bm();
  if (ev >= 0.0) {
    var x_2 = w + 200.0 - (w + 700.0) * ev;
    var y = h * 0.42 + h * 0.22 * ev;
    // Inline function 'kotlin.math.sin' call
    var x_3 = ev * 3.141592653589793;
    var fade = Math.sin(x_3);
    this.ql(-1, 7.0);
    this.hl_1.pk_1 = this.z10(x_2, y, x_2 + 330.0, y - 125.0, this.zq(12575743, 0.85 * fade), this.zq(12575743, 0.0), TileMode_CLAMP_getInstance());
    c.dl(x_2, y, x_2 + 330.0, y - 125.0, this.hl_1);
    this.hl_1.pk_1 = null;
    this.cr(c, x_2, y, 40.0, 14545407, fade);
  }
};
protoOf(BaseScenes).s10 = function (c, w, h, t, ev) {
  this.o10(c, w, h, t, 40, 0.6);
  var ground = h - 250.0;
  var mx = w * 0.74;
  var my = h > 1700 ? h * 0.52 : h * 0.5;
  this.cr(c, mx, my, 210.0, 11128818, 0.22);
  this.sl(-8550244);
  c.gl(mx, my, 84.0, this.hl_1);
  this.sl(-10129274);
  c.gl(mx - 28, my - 20, 17.0, this.hl_1);
  c.gl(mx + 26, my + 22, 23.0, this.hl_1);
  c.gl(mx + 18, my - 40, 9.0, this.hl_1);
  if (ev >= 0.0) {
    var tmp = -260.0 + (w + 900.0) * ev;
    var tmp_0 = my + 40.0;
    // Inline function 'kotlin.math.sin' call
    var x = ev * 3.141592653589793;
    var tmp_1 = tmp_0 - Math.sin(x) * 85.0;
    // Inline function 'kotlin.math.sin' call
    var x_0 = ev * 25.0;
    var tmp$ret$1 = Math.sin(x_0);
    sleigh(this, c, tmp, tmp_1 + tmp$ret$1 * 6.0, ev);
  }
  this.t10(c, w, h, ground - 70.0, 60.0, 0.0052, 1.0, -16777216, 0.35);
  var _iterator__ex2g4s = listOf_0([to(0.06, 0.8), to(0.2, 1.1), to(0.9, 1.25), to(0.77, 0.85)]).g();
  while (_iterator__ex2g4s.h()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.i();
    var x_1 = _destruct__k2r9zo.h8();
    var s = _destruct__k2r9zo.i8();
    this.u10(c, x_1 * w, ground + 20.0, s);
  }
  this.t10(c, w, h, ground + 10.0, 34.0, 0.0068, 3.4, -16645370, 0.6);
  this.v10(c, w * 0.46, ground + 22.0, t);
  this.t10(c, w, h, ground + 85.0, 26.0, 0.0058, 5.0, -16579318, 0.85);
  var _iterator__ex2g4s_0 = this.jl_1.g();
  $l$loop: while (_iterator__ex2g4s_0.h()) {
    var d = _iterator__ex2g4s_0.i();
    var z = 0.35 + d.gr_1 * 0.65;
    var y = (d.fr_1 * (h + 80) + t * (38.0 + 75.0 * z)) % (h + 80) - 40;
    var tmp_2 = d.er_1 * w;
    // Inline function 'kotlin.math.sin' call
    var x_2 = t * 0.5 * z + d.hr_1;
    var x_3 = (tmp_2 + Math.sin(x_2) * 38.0 * z + t * 7.0) % w;
    if (this.ol_1.ox(x_3, y))
      continue $l$loop;
    this.sl(this.zq(12899042, 0.25 + 0.55 * z));
    c.gl(x_3, y, 1.5 + 4.2 * z * z, this.hl_1);
  }
};
protoOf(BaseScenes).t10 = function (c, w, h, y, amp, f, ph, col, edge) {
  this.il_1.ex();
  this.il_1.in(-30.0, h + 40);
  var x = -30.0;
  while (x <= w + 30) {
    var tmp = x;
    // Inline function 'kotlin.math.sin' call
    var x_0 = x * f + ph;
    var tmp$ret$0 = Math.sin(x_0);
    this.il_1.nn(tmp, y + tmp$ret$0 * amp);
    x = x + 15.0;
  }
  this.il_1.nn(w + 30, h + 40);
  this.il_1.ln();
  this.sl(col);
  c.fx(this.il_1, this.hl_1);
  this.ql(this.zq(12572914, edge), 4.0);
  c.fx(this.il_1, this.hl_1);
};
protoOf(BaseScenes).u10 = function (c, x, y, s) {
  this.sl(-13425892);
  c.br(x - 7 * s, y - 30 * s, x + 7 * s, y, this.hl_1);
  var inductionVariable = 0;
  if (inductionVariable <= 2)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var b = y - 24 * s - imul_0(i, 52) * s;
      var hw = (66.0 - i * 15.0) * s;
      var tip = b - 88 * s;
      this.sl(this.lr(2054728, 329484, 0.25));
      this.rl(c, BaseScenes$pine$lambda(x, hw, b, tip));
      this.sl(-7891029);
      this.rl(c, BaseScenes$pine$lambda_0(x, hw, tip, s));
    }
     while (inductionVariable <= 2);
};
protoOf(BaseScenes).v10 = function (c, x, y, t) {
  var inductionVariable = 0;
  if (inductionVariable <= 6)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var k = (t * 0.09 + i / 7.0) % 1.0;
      var tmp = 0.26 * (1 - k);
      // Inline function 'kotlin.math.min' call
      var b = k * 6;
      var tmp$ret$0 = Math.min(1.0, b);
      this.sl(this.zq(10465478, tmp * tmp$ret$0));
      var tmp_0 = x + 62;
      // Inline function 'kotlin.math.sin' call
      var x_0 = k * 5 + t * 0.3;
      var tmp$ret$1 = Math.sin(x_0);
      c.gl(tmp_0 + tmp$ret$1 * 24 * k + 30 * k, y - 205 - k * 230, 9 + 28 * k, this.hl_1);
    }
     while (inductionVariable <= 6);
  this.sl(-11915736);
  c.br(x + 48, y - 205, x + 76, y - 120, this.hl_1);
  this.sl(-12967139);
  c.br(x - 100, y - 100, x + 100, y + 20, this.hl_1);
  this.ql(-14544113, 3.0);
  var inductionVariable_0 = 1;
  if (inductionVariable_0 <= 4)
    do {
      var k_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      c.dl(x - 100, y - 100 + k_0 * 22.0, x + 100, y - 100 + k_0 * 22.0, this.hl_1);
    }
     while (inductionVariable_0 <= 4);
  this.sl(-7891029);
  this.rl(c, BaseScenes$cabin$lambda(x, y));
  this.sl(-13886955);
  this.rl(c, BaseScenes$cabin$lambda_0(x, y));
  // Inline function 'kotlin.math.sin' call
  var x_1 = t * 5.3;
  var tmp_1 = 0.8 + 0.12 * Math.sin(x_1);
  // Inline function 'kotlin.math.sin' call
  var x_2 = t * 8.9;
  var f = tmp_1 + 0.08 * Math.sin(x_2);
  this.cr(c, x - 50, y - 48, 120.0, 16757852, 0.4 * f);
  this.sl(this.lr(16760427, 3151109, 1 - f));
  c.br(x - 74, y - 72, x - 26, y - 26, this.hl_1);
  this.ql(-14544113, 4.0);
  c.dl(x - 50, y - 72, x - 50, y - 26, this.hl_1);
  c.dl(x - 74, y - 49, x - 26, y - 49, this.hl_1);
  this.sl(-8771024);
  c.jr(x + 16, y - 76, x + 62, y + 20, 8.0, 8.0, this.hl_1);
  this.ql(-12612516, 6.0);
  c.gl(x + 39, y - 46, 12.0, this.hl_1);
  // Inline function 'kotlin.intArrayOf' call
  var lights = new Int32Array([16734810, 16762458, 5951626, 6990079]);
  var inductionVariable_1 = 0;
  if (inductionVariable_1 <= 10)
    do {
      var k_1 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      var q = k_1 / 10.0;
      var lx = x - 112 + 224 * q;
      var tmp_2 = y - 88;
      // Inline function 'kotlin.math.min' call
      var b_0 = 1 - q;
      var ly = tmp_2 + 60 * -Math.min(q, b_0) * 3.05 + 12;
      // Inline function 'kotlin.math.sin' call
      var x_3 = t * 1.7 + k_1 * 1.57;
      // Inline function 'kotlin.math.max' call
      var b_1 = Math.sin(x_3);
      var on = 0.45 + 0.55 * Math.max(0.0, b_1);
      this.sl(this.zq(lights[k_1 % 4 | 0], on));
      c.gl(lx, ly, 5.5, this.hl_1);
    }
     while (inductionVariable_1 <= 10);
};
protoOf(BaseScenes).w10 = function (c, w, h, t, ev) {
  var inductionVariable = 0;
  if (inductionVariable < 60)
    $l$loop: do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var d = this.jl_1.n(i);
      var y = ((d.fr_1 * h - t * (5 + 12 * d.gr_1)) % h + h) % h;
      if (this.ol_1.ox(d.er_1 * w, y))
        continue $l$loop;
      var tmp = 0.4 * d.gr_1;
      // Inline function 'kotlin.math.sin' call
      var x = t * 0.8 + d.hr_1;
      var tmp$ret$0 = Math.sin(x);
      this.sl(this.zq(9433312, 0.12 + tmp * (0.5 + 0.5 * tmp$ret$0)));
      var tmp_0 = d.er_1 * w;
      // Inline function 'kotlin.math.sin' call
      var x_0 = t * 0.25 + d.hr_1;
      var tmp$ret$1 = Math.sin(x_0);
      c.gl(tmp_0 + tmp$ret$1 * 26, y, 1.4 + 2.4 * d.gr_1, this.hl_1);
    }
     while (inductionVariable < 60);
  if (ev >= 0.0) {
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 16)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var d_0 = this.jl_1.n(i_0);
        var x_1 = w + 120.0 - (w + 700.0) * ev + d_0.er_1 * 330.0;
        var tmp_1 = h * 0.63 + (d_0.fr_1 - 0.5) * 230.0;
        // Inline function 'kotlin.math.sin' call
        var x_2 = ev * 18 + d_0.hr_1;
        var y_0 = tmp_1 + Math.sin(x_2) * 13.0;
        // Inline function 'kotlin.math.sin' call
        var x_3 = ev * 95 + d_0.hr_1;
        var tail = Math.sin(x_3) * 6.0;
        this.sl(this.zq(16763279, 0.45 + 0.5 * d_0.gr_1));
        c.tl(x_1 - 17, y_0 - 6, x_1 + 15, y_0 + 6, this.hl_1);
        this.rl(c, BaseScenes$sea$lambda(x_1, y_0, tail));
      }
       while (inductionVariable_0 <= 16);
  }
  var low = h > 1700 ? 0.7 : 0.74;
  jellyfish(this, c, w * 0.3, h * (low - 0.03), 1.25, t, 0);
  jellyfish(this, c, w * 0.73, h * (low + 0.07), 0.9, t + 2.1, 1);
  jellyfish(this, c, w * 0.6, h * (low - 0.14), 0.55, t + 4.0, 2);
  jellyfish(this, c, w * 0.14, h * (low + 0.16), 0.5, t + 5.5, 3);
};
function Color() {
  this.u11_1 = -1;
  this.v11_1 = -16777216;
}
protoOf(Color).w11 = function (a, r, g, b) {
  return (a & 255) << 24 | (r & 255) << 16 | (g & 255) << 8 | b & 255;
};
protoOf(Color).k1k = function (r, g, b) {
  return this.w11(255, r, g, b);
};
protoOf(Color).r1k = function (c, alpha) {
  var a = (c >>> 24 | 0) / 255.0 * alpha;
  return a >= 1.0 ? '#' + padStart(toString_2(c & 16777215, 16), 6, _Char___init__impl__6a9atx(48)) : 'rgba(' + (c >> 16 & 255) + ',' + (c >> 8 & 255) + ',' + (c & 255) + ',' + round(a * 1000) / 1000 + ')';
};
protoOf(Color).s1k = function (c, alpha, $super) {
  alpha = alpha === VOID ? 1.0 : alpha;
  return $super === VOID ? this.r1k(c, alpha) : $super.r1k.call(this, c, alpha);
};
var Color_instance;
function Color_getInstance() {
  return Color_instance;
}
function Point(x, y) {
  x = x === VOID ? 0 : x;
  y = y === VOID ? 0 : y;
  this.g1k_1 = x;
  this.h1k_1 = y;
}
protoOf(Point).toString = function () {
  return 'Point(x=' + this.g1k_1 + ', y=' + this.h1k_1 + ')';
};
protoOf(Point).hashCode = function () {
  var result = this.g1k_1;
  result = imul_0(result, 31) + this.h1k_1 | 0;
  return result;
};
protoOf(Point).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Point))
    return false;
  if (!(this.g1k_1 === other.g1k_1))
    return false;
  if (!(this.h1k_1 === other.h1k_1))
    return false;
  return true;
};
function PointF(x, y) {
  x = x === VOID ? 0.0 : x;
  y = y === VOID ? 0.0 : y;
  this.d1b_1 = x;
  this.e1b_1 = y;
}
protoOf(PointF).toString = function () {
  return 'PointF(x=' + this.d1b_1 + ', y=' + this.e1b_1 + ')';
};
protoOf(PointF).hashCode = function () {
  var result = getNumberHashCode(this.d1b_1);
  result = imul_0(result, 31) + getNumberHashCode(this.e1b_1) | 0;
  return result;
};
protoOf(PointF).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof PointF))
    return false;
  if (!equals(this.d1b_1, other.d1b_1))
    return false;
  if (!equals(this.e1b_1, other.e1b_1))
    return false;
  return true;
};
function RectF(left, top, right, bottom) {
  left = left === VOID ? 0.0 : left;
  top = top === VOID ? 0.0 : top;
  right = right === VOID ? 0.0 : right;
  bottom = bottom === VOID ? 0.0 : bottom;
  this.or_1 = left;
  this.pr_1 = top;
  this.qr_1 = right;
  this.rr_1 = bottom;
}
protoOf(RectF).d1h = function () {
  return this.or_1 >= this.qr_1 || this.pr_1 >= this.rr_1;
};
protoOf(RectF).sr = function (l, t, r, b) {
  this.or_1 = l;
  this.pr_1 = t;
  this.qr_1 = r;
  this.rr_1 = b;
};
protoOf(RectF).b1h = function () {
  return this.sr(0.0, 0.0, 0.0, 0.0);
};
protoOf(RectF).vr = function () {
  return this.qr_1 - this.or_1;
};
protoOf(RectF).yw = function () {
  return this.rr_1 - this.pr_1;
};
protoOf(RectF).uw = function () {
  return (this.or_1 + this.qr_1) / 2;
};
protoOf(RectF).z1b = function () {
  return (this.pr_1 + this.rr_1) / 2;
};
protoOf(RectF).ox = function (x, y) {
  return this.or_1 < this.qr_1 && this.pr_1 < this.rr_1 && x >= this.or_1 && x < this.qr_1 && y >= this.pr_1 && y < this.rr_1;
};
protoOf(RectF).c1h = function (o) {
  if (o.d1h())
    return Unit_instance;
  if (this.d1h()) {
    this.sr(o.or_1, o.pr_1, o.qr_1, o.rr_1);
  } else {
    var tmp0 = this.or_1;
    // Inline function 'kotlin.math.min' call
    var b = o.or_1;
    var tmp = Math.min(tmp0, b);
    var tmp0_0 = this.pr_1;
    // Inline function 'kotlin.math.min' call
    var b_0 = o.pr_1;
    var tmp_0 = Math.min(tmp0_0, b_0);
    var tmp0_1 = this.qr_1;
    // Inline function 'kotlin.math.max' call
    var b_1 = o.qr_1;
    var tmp_1 = Math.max(tmp0_1, b_1);
    var tmp0_2 = this.rr_1;
    // Inline function 'kotlin.math.max' call
    var b_2 = o.rr_1;
    var tmp$ret$3 = Math.max(tmp0_2, b_2);
    this.sr(tmp, tmp_0, tmp_1, tmp$ret$3);
  }
};
var TileMode_CLAMP_instance;
var TileMode_entriesInitialized;
function TileMode_initEntries() {
  if (TileMode_entriesInitialized)
    return Unit_instance;
  TileMode_entriesInitialized = true;
  TileMode_CLAMP_instance = new TileMode('CLAMP', 0);
}
function TileMode(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function TileMode_CLAMP_getInstance() {
  TileMode_initEntries();
  return TileMode_CLAMP_instance;
}
function Shader() {
}
protoOf(Shader).u1k = function (grad, colors, at) {
  var inductionVariable = 0;
  var last = colors.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp1_elvis_lhs = at == null ? null : at[i];
      grad.addColorStop(coerceIn(tmp1_elvis_lhs == null ? i / (colors.length - 1.0) : tmp1_elvis_lhs, 0.0, 1.0), Color_instance.s1k(colors[i]));
    }
     while (inductionVariable <= last);
  return grad;
};
function LinearGradient_init_$Init$(x, y, x2, y2, a, b, m, $this) {
  // Inline function 'kotlin.intArrayOf' call
  var tmp$ret$0 = new Int32Array([a, b]);
  LinearGradient.call($this, x, y, x2, y2, tmp$ret$0, null, m);
  return $this;
}
function LinearGradient_init_$Create$(x, y, x2, y2, a, b, m) {
  return LinearGradient_init_$Init$(x, y, x2, y2, a, b, m, objectCreate(protoOf(LinearGradient)));
}
function LinearGradient(x, y, x2, y2, c, f, m) {
  Shader.call(this);
  this.v1k_1 = x;
  this.w1k_1 = y;
  this.x1k_1 = x2;
  this.y1k_1 = y2;
  this.z1k_1 = c;
  this.a1l_1 = f;
}
protoOf(LinearGradient).t1k = function (g) {
  return this.u1k(g.createLinearGradient(this.v1k_1, this.w1k_1, this.x1k_1, this.y1k_1), this.z1k_1, this.a1l_1);
};
function RadialGradient_init_$Init$(x, y, r, a, b, m, $this) {
  // Inline function 'kotlin.intArrayOf' call
  var tmp$ret$0 = new Int32Array([a, b]);
  RadialGradient.call($this, x, y, r, tmp$ret$0, null, m);
  return $this;
}
function RadialGradient_init_$Create$(x, y, r, a, b, m) {
  return RadialGradient_init_$Init$(x, y, r, a, b, m, objectCreate(protoOf(RadialGradient)));
}
function RadialGradient(x, y, r, c, f, m) {
  Shader.call(this);
  this.b1l_1 = x;
  this.c1l_1 = y;
  this.d1l_1 = r;
  this.e1l_1 = c;
  this.f1l_1 = f;
}
protoOf(RadialGradient).t1k = function (g) {
  // Inline function 'kotlin.math.max' call
  var a = this.d1l_1;
  var tmp$ret$0 = Math.max(a, 0.01);
  return this.u1k(g.createRadialGradient(this.b1l_1, this.c1l_1, 0, this.b1l_1, this.c1l_1, tmp$ret$0), this.e1l_1, this.f1l_1);
};
var Mode_MULTIPLY_instance;
var Mode_SRC_IN_instance;
var Mode_entriesInitialized;
function Mode_initEntries() {
  if (Mode_entriesInitialized)
    return Unit_instance;
  Mode_entriesInitialized = true;
  Mode_MULTIPLY_instance = new Mode('MULTIPLY', 0);
  Mode_SRC_IN_instance = new Mode('SRC_IN', 1);
}
function Mode(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Mode_MULTIPLY_getInstance() {
  Mode_initEntries();
  return Mode_MULTIPLY_instance;
}
function Mode_SRC_IN_getInstance() {
  Mode_initEntries();
  return Mode_SRC_IN_instance;
}
function PorterDuffColorFilter(color, mode) {
  this.g1l_1 = color;
  this.h1l_1 = mode;
}
var BlendMode_LIGHTEN_instance;
var BlendMode_entriesInitialized;
function BlendMode_initEntries() {
  if (BlendMode_entriesInitialized)
    return Unit_instance;
  BlendMode_entriesInitialized = true;
  BlendMode_LIGHTEN_instance = new BlendMode('LIGHTEN', 0);
}
function BlendMode(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Companion_15() {
  Companion_instance_15 = this;
  this.on_1 = 0;
  this.pn_1 = 2;
  this.qn_1 = "Roboto,system-ui,-apple-system,'Segoe UI',sans-serif";
  this.rn_1 = "ui-monospace,'Roboto Mono','Droid Sans Mono',Menlo,Consolas,monospace";
  this.sn_1 = new Typeface("Roboto,system-ui,-apple-system,'Segoe UI',sans-serif", 400, false);
  this.tn_1 = new Typeface("Roboto,system-ui,-apple-system,'Segoe UI',sans-serif", 700, false);
  this.un_1 = new Typeface("ui-monospace,'Roboto Mono','Droid Sans Mono',Menlo,Consolas,monospace", 400, false);
}
protoOf(Companion_15).vn = function (name, style) {
  var i = style === 2;
  switch (name) {
    case 'sans-serif-thin':
      return new Typeface("Roboto,system-ui,-apple-system,'Segoe UI',sans-serif", 100, i);
    case 'sans-serif-light':
      return new Typeface("Roboto,system-ui,-apple-system,'Segoe UI',sans-serif", 300, i);
    case 'sans-serif-black':
      return new Typeface("Roboto,system-ui,-apple-system,'Segoe UI',sans-serif", 900, i);
    case 'sans-serif-condensed-light':
      return new Typeface("'Roboto Condensed','Avenir Next Condensed','Arial Narrow',Roboto,system-ui,-apple-system,'Segoe UI',sans-serif", 300, i);
    case 'serif':
      return new Typeface("'Noto Serif',Georgia,'Times New Roman',serif", 400, i);
    case 'serif-monospace':
      return new Typeface("'Cutive Mono','Courier New',Courier,monospace", 400, i);
    case 'monospace':
      return new Typeface("ui-monospace,'Roboto Mono','Droid Sans Mono',Menlo,Consolas,monospace", 400, i);
    case 'cursive':
      return new Typeface("'Dancing Script','Snell Roundhand','Segoe Script',cursive", 400, i);
    case 'casual':
      return new Typeface("'Coming Soon','Bradley Hand','Segoe Print','Comic Sans MS',cursive", 400, i);
    case 'sans-serif-smallcaps':
      return new Typeface("Roboto,system-ui,-apple-system,'Segoe UI',sans-serif", 400, i, true);
    default:
      return new Typeface("Roboto,system-ui,-apple-system,'Segoe UI',sans-serif", 400, i);
  }
};
var Companion_instance_15;
function Companion_getInstance_15() {
  if (Companion_instance_15 == null)
    new Companion_15();
  return Companion_instance_15;
}
function Typeface(family, weight, italic, caps) {
  Companion_getInstance_15();
  caps = caps === VOID ? false : caps;
  this.i1l_1 = family;
  this.j1l_1 = weight;
  this.k1l_1 = italic;
  this.l1l_1 = caps;
}
protoOf(Typeface).m1l = function (size) {
  var tmp = (this.k1l_1 ? 'italic ' : '') + (this.l1l_1 ? 'small-caps ' : '') + this.j1l_1 + ' ';
  // Inline function 'kotlin.math.max' call
  return tmp + Math.max(size, 0.1) + 'px ' + this.i1l_1;
};
var Style_FILL_instance;
var Style_STROKE_instance;
var Style_entriesInitialized;
function Style_initEntries() {
  if (Style_entriesInitialized)
    return Unit_instance;
  Style_entriesInitialized = true;
  Style_FILL_instance = new Style('FILL', 0);
  Style_STROKE_instance = new Style('STROKE', 1);
}
var Cap_BUTT_instance;
var Cap_ROUND_instance;
var Cap_SQUARE_instance;
var Cap_entriesInitialized;
function Cap_initEntries() {
  if (Cap_entriesInitialized)
    return Unit_instance;
  Cap_entriesInitialized = true;
  Cap_BUTT_instance = new Cap('BUTT', 0, 'butt');
  Cap_ROUND_instance = new Cap('ROUND', 1, 'round');
  Cap_SQUARE_instance = new Cap('SQUARE', 2, 'square');
}
var Join_MITER_instance;
var Join_ROUND_instance;
var Join_entriesInitialized;
function Join_initEntries() {
  if (Join_entriesInitialized)
    return Unit_instance;
  Join_entriesInitialized = true;
  Join_MITER_instance = new Join('MITER', 0, 'miter');
  Join_ROUND_instance = new Join('ROUND', 1, 'round');
}
var Align_LEFT_instance;
var Align_CENTER_instance;
var Align_RIGHT_instance;
var Align_entriesInitialized;
function Align_initEntries() {
  if (Align_entriesInitialized)
    return Unit_instance;
  Align_entriesInitialized = true;
  Align_LEFT_instance = new Align('LEFT', 0, 'left');
  Align_CENTER_instance = new Align('CENTER', 1, 'center');
  Align_RIGHT_instance = new Align('RIGHT', 2, 'right');
}
function _get_scratch__sartcn($this) {
  var tmp0 = $this.p1l_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('scratch', 1, tmp, Paint$Companion$_get_scratch_$ref_9f64wo(), null);
  return tmp0.d1();
}
function Paint$Companion$scratch$delegate$lambda() {
  return canvasOf(8, 8).getContext('2d');
}
function Paint$Companion$_get_scratch_$ref_9f64wo() {
  return constructCallableReference(function (p0) {
    return _get_scratch__sartcn(p0);
  }, 1, 0, 2);
}
function Style(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Cap(name, ordinal, css) {
  Enum.call(this, name, ordinal);
  this.s1l_1 = css;
}
function Join(name, ordinal, css) {
  Enum.call(this, name, ordinal);
  this.v1l_1 = css;
}
function Align(name, ordinal, css) {
  Enum.call(this, name, ordinal);
  this.y1l_1 = css;
}
function Companion_16() {
  Companion_instance_16 = this;
  this.n1l_1 = 1;
  this.o1l_1 = 2;
  var tmp = this;
  tmp.p1l_1 = lazy(Paint$Companion$scratch$delegate$lambda);
}
var Companion_instance_16;
function Companion_getInstance_16() {
  if (Companion_instance_16 == null)
    new Companion_16();
  return Companion_instance_16;
}
function Style_FILL_getInstance() {
  Style_initEntries();
  return Style_FILL_instance;
}
function Style_STROKE_getInstance() {
  Style_initEntries();
  return Style_STROKE_instance;
}
function Cap_BUTT_getInstance() {
  Cap_initEntries();
  return Cap_BUTT_instance;
}
function Cap_ROUND_getInstance() {
  Cap_initEntries();
  return Cap_ROUND_instance;
}
function Cap_SQUARE_getInstance() {
  Cap_initEntries();
  return Cap_SQUARE_instance;
}
function Join_MITER_getInstance() {
  Join_initEntries();
  return Join_MITER_instance;
}
function Join_ROUND_getInstance() {
  Join_initEntries();
  return Join_ROUND_instance;
}
function Align_LEFT_getInstance() {
  Align_initEntries();
  return Align_LEFT_instance;
}
function Align_CENTER_getInstance() {
  Align_initEntries();
  return Align_CENTER_instance;
}
function Align_RIGHT_getInstance() {
  Align_initEntries();
  return Align_RIGHT_instance;
}
function Paint(flags) {
  Companion_getInstance_16();
  flags = flags === VOID ? 0 : flags;
  this.nk_1 = Style_FILL_getInstance();
  this.ok_1 = -16777216;
  this.pk_1 = null;
  this.qk_1 = 0.0;
  this.rk_1 = Cap_BUTT_getInstance();
  this.sk_1 = Join_MITER_getInstance();
  this.tk_1 = null;
  this.uk_1 = Align_LEFT_getInstance();
  this.vk_1 = 12.0;
  this.wk_1 = null;
  this.xk_1 = true;
  this.yk_1 = null;
}
protoOf(Paint).q1i = function (v) {
  this.ok_1 = this.ok_1 & 16777215 | (v & 255) << 24;
};
protoOf(Paint).z1l = function () {
  return this.ok_1 >>> 24 | 0;
};
protoOf(Paint).a1m = function () {
  var tmp0_elvis_lhs = this.tk_1;
  return (tmp0_elvis_lhs == null ? Companion_getInstance_15().sn_1 : tmp0_elvis_lhs).m1l(this.vk_1);
};
protoOf(Paint).zn = function (s) {
  var f = this.a1m();
  if (_get_scratch__sartcn(Companion_getInstance_16()).font != f)
    _get_scratch__sartcn(Companion_getInstance_16()).font = f;
  var tmp = _get_scratch__sartcn(Companion_getInstance_16()).measureText(s).width;
  return (!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE();
};
function canvasOf(w, h) {
  var c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}
function path2d() {
  return new Path2D();
}
function rad(d) {
  return d / 180.0 * 3.141592653589793;
}
var Direction_CW_instance;
var Direction_entriesInitialized;
function Direction_initEntries() {
  if (Direction_entriesInitialized)
    return Unit_instance;
  Direction_entriesInitialized = true;
  Direction_CW_instance = new Direction('CW', 0);
}
function Direction(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function arc($this, l, t, r, b, from, sweep) {
  var tmp = (l + r) / 2;
  var tmp_0 = (t + b) / 2;
  // Inline function 'kotlin.math.abs' call
  var x = r - l;
  var tmp_1 = Math.abs(x) / 2;
  // Inline function 'kotlin.math.abs' call
  var x_0 = b - t;
  var tmp$ret$1 = Math.abs(x_0);
  $this.gn_1.ellipse(tmp, tmp_0, tmp_1, tmp$ret$1 / 2, 0, rad(from), rad(from + sweep), sweep < 0);
  $this.hn_1 = false;
}
function Direction_CW_getInstance() {
  Direction_initEntries();
  return Direction_CW_instance;
}
function Path() {
  this.gn_1 = path2d();
  this.hn_1 = true;
}
protoOf(Path).ex = function () {
  this.gn_1 = path2d();
  this.hn_1 = true;
};
protoOf(Path).in = function (x, y) {
  this.gn_1.moveTo(x, y);
  this.hn_1 = false;
};
protoOf(Path).nn = function (x, y) {
  this.gn_1.lineTo(x, y);
  this.hn_1 = false;
};
protoOf(Path).kn = function (x, y, x2, y2) {
  this.gn_1.quadraticCurveTo(x, y, x2, y2);
};
protoOf(Path).jn = function (x, y, x2, y2, x3, y3) {
  this.gn_1.bezierCurveTo(x, y, x2, y2, x3, y3);
};
protoOf(Path).ln = function () {
  this.gn_1.closePath();
};
protoOf(Path).a1j = function (x, y, r, d) {
  this.gn_1.moveTo(x + r, y);
  // Inline function 'kotlin.math.max' call
  var tmp$ret$0 = Math.max(r, 0.0);
  this.gn_1.arc(x, y, tmp$ret$0, 0, 2 * 3.141592653589793);
  this.gn_1.closePath();
};
protoOf(Path).z1i = function (l, t, r, b, d) {
  return this.s13(l, t, r, b, 0.0, 360.0);
};
protoOf(Path).y1i = function (l, t, r, b, rx, ry, d) {
  // Inline function 'kotlin.math.min' call
  var tmp0 = Math.min(rx, ry);
  var tmp0_0 = r - l;
  // Inline function 'kotlin.math.min' call
  var b_0 = b - t;
  // Inline function 'kotlin.math.min' call
  var b_1 = Math.min(tmp0_0, b_0) / 2;
  var tmp$ret$2 = Math.min(tmp0, b_1);
  var k = coerceAtLeast(tmp$ret$2, 0.0);
  this.gn_1.moveTo(l + k, t);
  this.gn_1.arcTo(r, t, r, b, k);
  this.gn_1.arcTo(r, b, l, b, k);
  this.gn_1.arcTo(l, b, l, t, k);
  this.gn_1.arcTo(l, t, r, t, k);
  this.gn_1.closePath();
  this.hn_1 = false;
};
protoOf(Path).s13 = function (l, t, r, b, from, sweep) {
  var x = (l + r) / 2;
  var y = (t + b) / 2;
  var tmp = (r - l) / 2;
  // Inline function 'kotlin.math.cos' call
  var x_0 = rad(from);
  var tmp_0 = x + tmp * Math.cos(x_0);
  var tmp_1 = (b - t) / 2;
  // Inline function 'kotlin.math.sin' call
  var x_1 = rad(from);
  var tmp$ret$1 = Math.sin(x_1);
  this.gn_1.moveTo(tmp_0, y + tmp_1 * tmp$ret$1);
  arc(this, l, t, r, b, from, sweep);
};
protoOf(Path).t13 = function (l, t, r, b, from, sweep, move) {
  var tmp;
  if (move) {
    this.s13(l, t, r, b, from, sweep);
    tmp = Unit_instance;
  } else {
    arc(this, l, t, r, b, from, sweep);
    tmp = Unit_instance;
  }
  return tmp;
};
function Matrix() {
  var tmp = this;
  // Inline function 'kotlin.doubleArrayOf' call
  tmp.ul_1 = new Float64Array([1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0]);
}
protoOf(Matrix).co = function (s, si, d, di, n) {
  var tmp = 0;
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp_0 = Array(8);
  while (tmp < 8) {
    tmp_0[tmp] = new Float64Array(9);
    tmp = tmp + 1 | 0;
  }
  var a = tmp_0;
  var inductionVariable = 0;
  if (inductionVariable <= 3)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var x = s[imul_0(i, 2)];
      var y = s[imul_0(i, 2) + 1 | 0];
      var u = d[imul_0(i, 2)];
      var v = d[imul_0(i, 2) + 1 | 0];
      var tmp_1 = imul_0(i, 2);
      // Inline function 'kotlin.doubleArrayOf' call
      a[tmp_1] = new Float64Array([x, y, 1.0, 0.0, 0.0, 0.0, -u * x, -u * y, u]);
      var tmp_2 = imul_0(i, 2) + 1 | 0;
      // Inline function 'kotlin.doubleArrayOf' call
      a[tmp_2] = new Float64Array([0.0, 0.0, 0.0, x, y, 1.0, -v * x, -v * y, v]);
    }
     while (inductionVariable <= 3);
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 7)
    do {
      var c = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var best = c;
      var inductionVariable_1 = c;
      if (inductionVariable_1 <= 7)
        do {
          var r = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          // Inline function 'kotlin.math.abs' call
          var x_0 = a[r][c];
          var tmp_3 = Math.abs(x_0);
          // Inline function 'kotlin.math.abs' call
          var x_1 = a[best][c];
          if (tmp_3 > Math.abs(x_1))
            best = r;
        }
         while (inductionVariable_1 <= 7);
      var q = a[c];
      a[c] = a[best];
      a[best] = q;
      // Inline function 'kotlin.math.abs' call
      var x_2 = a[c][c];
      if (Math.abs(x_2) < 1.0E-9)
        return false;
      var inductionVariable_2 = 0;
      if (inductionVariable_2 <= 7)
        do {
          var r_0 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          if (!(r_0 === c)) {
            var k = a[r_0][c] / a[c][c];
            if (!(k === 0.0)) {
              var inductionVariable_3 = c;
              if (inductionVariable_3 <= 8)
                do {
                  var j = inductionVariable_3;
                  inductionVariable_3 = inductionVariable_3 + 1 | 0;
                  var _array__4zh2yp = a[r_0];
                  _array__4zh2yp[j] = _array__4zh2yp[j] - k * a[c][j];
                }
                 while (inductionVariable_3 <= 8);
            }
          }
        }
         while (inductionVariable_2 <= 7);
    }
     while (inductionVariable_0 <= 7);
  var tmp_4 = this;
  var tmp_5 = 0;
  var tmp_6 = new Float64Array(9);
  while (tmp_5 < 9) {
    var tmp_7 = tmp_5;
    tmp_6[tmp_7] = tmp_7 === 8 ? 1.0 : a[tmp_7][8] / a[tmp_7][tmp_7];
    tmp_5 = tmp_5 + 1 | 0;
  }
  tmp_4.ul_1 = tmp_6;
  return true;
};
protoOf(Matrix).do = function (o) {
  var q = this.ul_1;
  var c0 = q[4] * q[8] - q[5] * q[7];
  var c1 = q[5] * q[6] - q[3] * q[8];
  var c2 = q[3] * q[7] - q[4] * q[6];
  var det = q[0] * c0 + q[1] * c1 + q[2] * c2;
  if (det === 0.0)
    return false;
  var tmp = o;
  // Inline function 'kotlin.doubleArrayOf' call
  tmp.ul_1 = new Float64Array([c0 / det, (q[2] * q[7] - q[1] * q[8]) / det, (q[1] * q[5] - q[2] * q[4]) / det, c1 / det, (q[0] * q[8] - q[2] * q[6]) / det, (q[2] * q[3] - q[0] * q[5]) / det, c2 / det, (q[1] * q[6] - q[0] * q[7]) / det, (q[0] * q[4] - q[1] * q[3]) / det]);
  return true;
};
protoOf(Matrix).vl = function (p) {
  var inductionVariable = 0;
  var last = p.length / 2 | 0;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var x = p[imul_0(i, 2)];
      var y = p[imul_0(i, 2) + 1 | 0];
      var z = this.ul_1[6] * x + this.ul_1[7] * y + this.ul_1[8];
      p[imul_0(i, 2)] = (this.ul_1[0] * x + this.ul_1[1] * y + this.ul_1[2]) / z;
      p[imul_0(i, 2) + 1 | 0] = (this.ul_1[3] * x + this.ul_1[4] * y + this.ul_1[5]) / z;
    }
     while (inductionVariable < last);
};
var Config_ARGB_8888_instance;
var Config_entriesInitialized;
function Config_initEntries() {
  if (Config_entriesInitialized)
    return Unit_instance;
  Config_entriesInitialized = true;
  Config_ARGB_8888_instance = new Config('ARGB_8888', 0);
}
function Config(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Copy(canvas, version) {
  this.b1m_1 = canvas;
  this.c1m_1 = version;
}
function Companion_17() {
}
protoOf(Companion_17).el = function (w, h, c) {
  return new Bitmap(canvasOf(w, h), w, h);
};
var Companion_instance_17;
function Companion_getInstance_17() {
  return Companion_instance_17;
}
function Config_ARGB_8888_getInstance() {
  Config_initEntries();
  return Config_ARGB_8888_instance;
}
function Bitmap(source, width, height) {
  this.u13_1 = source;
  this.v13_1 = width;
  this.w13_1 = height;
  this.x13_1 = 0;
  this.y13_1 = LinkedHashMap_init_$Create$();
}
protoOf(Bitmap).d1m = function () {
  this.x13_1 = this.x13_1 + 1 | 0;
};
protoOf(Bitmap).i1k = function (x, y, c) {
  var g = this.u13_1.getContext('2d');
  g.fillStyle = Color_instance.s1k(c);
  g.fillRect(x, y, 1, 1);
  this.x13_1 = this.x13_1 + 1 | 0;
};
protoOf(Bitmap).e1m = function (f) {
  if (f.h1l_1.equals(Mode_MULTIPLY_getInstance()) && f.g1l_1 === -1)
    return this.u13_1;
  var key = f.g1l_1.toString() + f.h1l_1.i1_1;
  var tmp0_safe_receiver = this.y13_1.f1(key);
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    if (tmp0_safe_receiver.c1m_1 === this.x13_1)
      return tmp0_safe_receiver.b1m_1;
  }
  var room = imul_0(this.v13_1, this.w13_1) > 60000 ? 2 : 40;
  var tmp1_safe_receiver = this.y13_1.n3(key);
  var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.b1m_1;
  var tmp;
  if (tmp2_elvis_lhs == null) {
    var tmp_0;
    if (this.y13_1.j() >= room) {
      var k = first(this.y13_1.u2());
      tmp_0 = ensureNotNull(this.y13_1.n3(k)).b1m_1;
    } else {
      tmp_0 = canvasOf(this.v13_1, this.w13_1);
    }
    tmp = tmp_0;
  } else {
    tmp = tmp2_elvis_lhs;
  }
  var c = tmp;
  var g = c.getContext('2d');
  g.globalCompositeOperation = 'copy';
  g.drawImage(this.u13_1, 0, 0, this.v13_1, this.w13_1);
  g.fillStyle = Color_instance.s1k(f.g1l_1);
  if (f.h1l_1.equals(Mode_MULTIPLY_getInstance())) {
    g.globalCompositeOperation = 'multiply';
    g.fillRect(0, 0, this.v13_1, this.w13_1);
    g.globalCompositeOperation = 'destination-in';
    g.drawImage(this.u13_1, 0, 0, this.v13_1, this.w13_1);
  } else {
    g.globalCompositeOperation = 'source-in';
    g.fillRect(0, 0, this.v13_1, this.w13_1);
  }
  var tmp0 = this.y13_1;
  // Inline function 'kotlin.collections.set' call
  var value = new Copy(c, this.x13_1);
  tmp0.v2(key, value);
  return c;
};
function BitmapFactory() {
}
protoOf(BitmapFactory).mn = function (r, id) {
  return ensureNotNull(r.im_1.f1(id));
};
var BitmapFactory_instance;
function BitmapFactory_getInstance() {
  return BitmapFactory_instance;
}
function Canvas_init_$Init$(b, $this) {
  Canvas.call($this, b.u13_1.getContext('2d'), b);
  return $this;
}
function Canvas_init_$Create$(b) {
  return Canvas_init_$Init$(b, objectCreate(protoOf(Canvas)));
}
function fills($this, p) {
  var s = p.pk_1;
  if (!(s == null)) {
    $this.zk_1.fillStyle = s.t1k($this.zk_1);
    $this.zk_1.globalAlpha = p.z1l() / 255.0;
  } else {
    $this.zk_1.fillStyle = Color_instance.s1k(p.ok_1);
    $this.zk_1.globalAlpha = 1;
  }
  var tmp0_safe_receiver = $this.al_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.d1m();
  }
}
function strokes($this, p) {
  var s = p.pk_1;
  if (!(s == null)) {
    $this.zk_1.strokeStyle = s.t1k($this.zk_1);
    $this.zk_1.globalAlpha = p.z1l() / 255.0;
  } else {
    $this.zk_1.strokeStyle = Color_instance.s1k(p.ok_1);
    $this.zk_1.globalAlpha = 1;
  }
  // Inline function 'kotlin.math.max' call
  var a = p.qk_1;
  var tmp$ret$0 = Math.max(a, 0.5);
  $this.zk_1.lineWidth = tmp$ret$0;
  $this.zk_1.lineCap = p.rk_1.s1l_1;
  $this.zk_1.lineJoin = p.sk_1.v1l_1;
  var tmp0_safe_receiver = $this.al_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.d1m();
  }
}
function paint($this, p) {
  if (p.nk_1.equals(Style_FILL_getInstance())) {
    fills($this, p);
    $this.zk_1.fill();
  } else {
    strokes($this, p);
    $this.zk_1.stroke();
  }
}
function picture_0($this, b, p, draw) {
  var f = p == null ? null : p.wk_1;
  var src = !(f == null) ? b.e1m(f) : b.u13_1;
  var tmp2_elvis_lhs = p == null ? null : p.z1l();
  $this.zk_1.globalAlpha = (tmp2_elvis_lhs == null ? 255 : tmp2_elvis_lhs) / 255.0;
  var tmp4_elvis_lhs = p == null ? null : p.xk_1;
  $this.zk_1.imageSmoothingEnabled = tmp4_elvis_lhs == null ? true : tmp4_elvis_lhs;
  var blend = !((p == null ? null : p.yk_1) == null);
  if (blend)
    $this.zk_1.globalCompositeOperation = 'lighten';
  draw(src);
  if (blend)
    $this.zk_1.globalCompositeOperation = 'source-over';
  $this.zk_1.globalAlpha = 1;
  var tmp6_safe_receiver = $this.al_1;
  if (tmp6_safe_receiver == null)
    null;
  else {
    tmp6_safe_receiver.d1m();
  }
}
function Canvas$drawBitmap$lambda(this$0, $to) {
  return function (it) {
    this$0.zk_1.drawImage(it, $to.or_1, $to.pr_1, $to.vr(), $to.yw());
    return Unit_instance;
  };
}
function Canvas$drawBitmap$lambda_0(this$0, $x, $y) {
  return function (it) {
    this$0.zk_1.drawImage(it, $x, $y);
    return Unit_instance;
  };
}
function Canvas$drawBitmap$lambda_1($b, $step, $q, $m, this$0) {
  return function (src) {
    var v = 0;
    while (v < $b.w13_1) {
      var tmp0 = $step;
      // Inline function 'kotlin.math.min' call
      var b = $b.w13_1 - v | 0;
      var n = Math.min(tmp0, b);
      $q[0] = 0.0;
      $q[1] = v;
      $q[2] = $b.v13_1;
      $q[3] = v + n | 0;
      $m.vl($q);
      var l = $q[0];
      var t = $q[1];
      var bottom = $q[3];
      $q[0] = $b.v13_1;
      $q[1] = v;
      $m.vl($q);
      this$0.zk_1.drawImage(src, 0, v, $b.v13_1, n, l, t, $q[0] - l, bottom - t + 0.6);
      v = v + n | 0;
    }
    return Unit_instance;
  };
}
function Canvas(g, owner) {
  this.zk_1 = g;
  this.al_1 = owner;
  this.bl_1 = null;
  this.cl_1 = ArrayList_init_$Create$();
}
protoOf(Canvas).wl = function () {
  this.cl_1.e(this.bl_1);
  this.zk_1.save();
  return this.cl_1.j();
};
protoOf(Canvas).bm = function () {
  if (this.cl_1.o())
    return Unit_instance;
  this.bl_1 = this.cl_1.d2(this.cl_1.j() - 1 | 0);
  this.zk_1.restore();
};
protoOf(Canvas).xl = function (x, y) {
  this.zk_1.translate(x, y);
};
protoOf(Canvas).yl = function (x, y) {
  this.zk_1.scale(x, y);
};
protoOf(Canvas).a1h = function (x, y, px, py) {
  this.zk_1.translate(px, py);
  this.zk_1.scale(x, y);
  this.zk_1.translate(-px, -py);
};
protoOf(Canvas).zl = function (d) {
  this.zk_1.rotate(rad(d));
};
protoOf(Canvas).am = function (d, px, py) {
  this.zk_1.translate(px, py);
  this.zk_1.rotate(rad(d));
  this.zk_1.translate(-px, -py);
};
protoOf(Canvas).wq = function (m) {
  this.bl_1 = m;
};
protoOf(Canvas).z13 = function (l, t, r, b) {
  this.zk_1.beginPath();
  // Inline function 'kotlin.math.max' call
  var a = r - l;
  var tmp = Math.max(a, 0.0);
  // Inline function 'kotlin.math.max' call
  var a_0 = b - t;
  var tmp$ret$1 = Math.max(a_0, 0.0);
  this.zk_1.rect(l, t, tmp, tmp$ret$1);
  this.zk_1.clip();
};
protoOf(Canvas).tr = function (r) {
  return this.z13(r.or_1, r.pr_1, r.qr_1, r.rr_1);
};
protoOf(Canvas).q1b = function (p) {
  this.zk_1.clip(p.gn_1);
};
protoOf(Canvas).fl = function (c) {
  this.zk_1.save();
  this.zk_1.setTransform(1, 0, 0, 1, 0, 0);
  this.zk_1.fillStyle = Color_instance.s1k(c);
  this.zk_1.fillRect(0, 0, this.zk_1.canvas.width, this.zk_1.canvas.height);
  this.zk_1.restore();
  var tmp0_safe_receiver = this.al_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.d1m();
  }
};
protoOf(Canvas).fx = function (path, p) {
  if (p.nk_1.equals(Style_FILL_getInstance())) {
    fills(this, p);
    this.zk_1.fill(path.gn_1);
  } else {
    strokes(this, p);
    this.zk_1.stroke(path.gn_1);
  }
};
protoOf(Canvas).dl = function (x, y, x2, y2, p) {
  strokes(this, p);
  this.zk_1.beginPath();
  this.zk_1.moveTo(x, y);
  this.zk_1.lineTo(x2, y2);
  this.zk_1.stroke();
};
protoOf(Canvas).br = function (l, t, r, b, p) {
  if (p.nk_1.equals(Style_FILL_getInstance())) {
    if (r <= l || b <= t)
      return Unit_instance;
    fills(this, p);
    this.zk_1.fillRect(l, t, r - l, b - t);
  } else {
    strokes(this, p);
    this.zk_1.strokeRect(l, t, r - l, b - t);
  }
};
protoOf(Canvas).ur = function (r, p) {
  return this.br(r.or_1, r.pr_1, r.qr_1, r.rr_1, p);
};
protoOf(Canvas).gl = function (x, y, r, p) {
  if (!(r > 0.0))
    return Unit_instance;
  this.zk_1.beginPath();
  this.zk_1.arc(x, y, r, 0, 2 * 3.141592653589793);
  paint(this, p);
};
protoOf(Canvas).tl = function (l, t, r, b, p) {
  if (!(r > l && b > t))
    return Unit_instance;
  this.zk_1.beginPath();
  this.zk_1.ellipse((l + r) / 2, (t + b) / 2, (r - l) / 2, (b - t) / 2, 0, 0, 2 * 3.141592653589793);
  paint(this, p);
};
protoOf(Canvas).gx = function (l, t, r, b, from, sweep, middle, p) {
  if (!(r > l && b > t) || sweep === 0.0)
    return Unit_instance;
  var x = (l + r) / 2;
  var y = (t + b) / 2;
  this.zk_1.beginPath();
  if (middle) {
    this.zk_1.moveTo(x, y);
  }
  // Inline function 'kotlin.math.abs' call
  if (Math.abs(sweep) >= 360)
    this.zk_1.ellipse(x, y, (r - l) / 2, (b - t) / 2, 0, 0, 2 * 3.141592653589793);
  else {
    this.zk_1.ellipse(x, y, (r - l) / 2, (b - t) / 2, 0, rad(from), rad(from + sweep), sweep < 0);
  }
  if (middle) {
    this.zk_1.closePath();
  }
  paint(this, p);
};
protoOf(Canvas).jr = function (l, t, r, b, rx, ry, p) {
  if (!(r > l && b > t))
    return Unit_instance;
  // Inline function 'kotlin.math.min' call
  var tmp0 = Math.min(rx, ry);
  var tmp0_0 = r - l;
  // Inline function 'kotlin.math.min' call
  var b_0 = b - t;
  // Inline function 'kotlin.math.min' call
  var b_1 = Math.min(tmp0_0, b_0) / 2;
  var tmp$ret$2 = Math.min(tmp0, b_1);
  var k = coerceAtLeast(tmp$ret$2, 0.0);
  this.zk_1.beginPath();
  this.zk_1.moveTo(l + k, t);
  this.zk_1.arcTo(r, t, r, b, k);
  this.zk_1.arcTo(r, b, l, b, k);
  this.zk_1.arcTo(l, b, l, t, k);
  this.zk_1.arcTo(l, t, r, t, k);
  this.zk_1.closePath();
  paint(this, p);
};
protoOf(Canvas).s12 = function (a, from, n, p) {
  var s = p.qk_1;
  var style = p.nk_1;
  this.zk_1.beginPath();
  var round = p.rk_1.equals(Cap_ROUND_getInstance());
  var i = from;
  while ((i + 1 | 0) < (from + n | 0)) {
    if (round) {
      this.zk_1.moveTo(a[i] + s / 2, a[i + 1 | 0]);
      this.zk_1.arc(a[i], a[i + 1 | 0], s / 2, 0, 2 * 3.141592653589793);
    } else
      this.zk_1.rect(a[i] - s / 2, a[i + 1 | 0] - s / 2, s, s);
    i = i + 2 | 0;
  }
  p.nk_1 = Style_FILL_getInstance();
  paint(this, p);
  p.nk_1 = style;
};
protoOf(Canvas).t11 = function (s, x, y, p) {
  fills(this, p);
  var f = p.a1m();
  if (this.zk_1.font != f)
    this.zk_1.font = f;
  this.zk_1.textAlign = p.uk_1.y1l_1;
  this.zk_1.fillText(s, x, y);
};
protoOf(Canvas).ir = function (b, from, to, p) {
  if (to.d1h())
    return Unit_instance;
  picture_0(this, b, p, Canvas$drawBitmap$lambda(this, to));
};
protoOf(Canvas).yq = function (b, x, y, p) {
  var m = this.bl_1;
  if (m == null) {
    picture_0(this, b, p, Canvas$drawBitmap$lambda_0(this, x, y));
    return Unit_instance;
  }
  var q = new Float32Array(4);
  var step = 2;
  picture_0(this, b, p, Canvas$drawBitmap$lambda_1(b, step, q, m, this));
};
protoOf(Canvas).p1b = function (b, w, h, v, vo, c, co, p) {
};
function BlendMode_LIGHTEN_getInstance() {
  BlendMode_initEntries();
  return BlendMode_LIGHTEN_instance;
}
function step_1($this) {
  var l = $this.k12_1 * 15525485 + 11;
  // Inline function 'kotlin.math.floor' call
  var x = l / 1.6777216E7;
  var c = Math.floor(x);
  var h = $this.j12_1 * 15525485 + $this.k12_1 * 1502 + c;
  $this.k12_1 = l - c * 1.6777216E7;
  var tmp = $this;
  // Inline function 'kotlin.math.floor' call
  var x_0 = h / 1.6777216E7;
  tmp.j12_1 = h - Math.floor(x_0) * 1.6777216E7;
}
function next($this, bits) {
  step_1($this);
  var k = 1.0;
  // Inline function 'kotlin.repeat' call
  var times = 48 - bits | 0;
  var inductionVariable = 0;
  if (inductionVariable < times)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      k = k * 2;
    }
     while (inductionVariable < times);
  // Inline function 'kotlin.math.floor' call
  var x = ($this.j12_1 * 1.6777216E7 + $this.k12_1) / k;
  return Math.floor(x);
}
function Companion_18() {
  this.f1m_1 = 1.6777216E7;
}
var Companion_instance_18;
function Companion_getInstance_18() {
  return Companion_instance_18;
}
function Random_1(seed) {
  seed = seed === VOID ? Default_getInstance().v8() : seed;
  var tmp = bitwiseXor(seed, new Long(-554899859, 5));
  // Inline function 'kotlin.Long.minus' call
  var this_0 = new Long(0, 65536);
  var tmp$ret$0 = subtract(this_0, fromInt(1));
  var s = bitwiseAnd(tmp, tmp$ret$0);
  this.j12_1 = toNumber(shiftRightUnsigned(s, 24));
  this.k12_1 = toNumber(bitwiseAnd(s, new Long(16777215, 0)));
}
protoOf(Random_1).l12 = function () {
  step_1(this);
  return this.j12_1 / 1.6777216E7;
};
protoOf(Random_1).o1b = function () {
  return !(next(this, 1) === 0.0);
};
protoOf(Random_1).r12 = function (n) {
  var r = next(this, 31);
  var tmp;
  if ((n & (n - 1 | 0)) === 0) {
    // Inline function 'kotlin.math.floor' call
    var x = r * n / 2.147483648E9;
    var tmp$ret$0 = Math.floor(x);
    tmp = numberToInt(tmp$ret$0);
  } else {
    tmp = numberToInt(r % n);
  }
  return tmp;
};
function Companion_19() {
  Companion_instance_19 = this;
  this.l1g_1 = new Locale();
}
protoOf(Companion_19).m1g = function () {
  return this.l1g_1;
};
var Companion_instance_19;
function Companion_getInstance_19() {
  if (Companion_instance_19 == null)
    new Companion_19();
  return Companion_instance_19;
}
function Locale() {
  Companion_getInstance_19();
}
function Date_0(time) {
  time = time === VOID ? now() : time;
  this.g1m_1 = time;
}
protoOf(Date_0).h1m = function () {
  var t = toNumber(this.g1m_1);
  return new Date(t);
};
function now() {
  var tmp = Date.now();
  return numberToLong((!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE());
}
function Companion_20() {
  this.om_1 = 1;
  this.pm_1 = 2;
  this.qm_1 = 5;
  this.rm_1 = 6;
  this.sm_1 = 10;
  this.tm_1 = 11;
  this.um_1 = 12;
  this.vm_1 = 13;
  this.wm_1 = 14;
  this.xm_1 = 6;
  this.ym_1 = 11;
}
protoOf(Companion_20).zm = function () {
  return new Calendar();
};
var Companion_instance_20;
function Companion_getInstance_20() {
  return Companion_instance_20;
}
function Calendar() {
  this.an_1 = now();
}
protoOf(Calendar).n = function (f) {
  var t = toNumber(this.an_1);
  var d = new Date(t);
  var tmp;
  switch (f) {
    case 1:
      tmp = d.getFullYear();
      break;
    case 2:
      tmp = d.getMonth();
      break;
    case 5:
      tmp = d.getDate();
      break;
    case 11:
      tmp = d.getHours();
      break;
    case 10:
      tmp = d.getHours() % 12;
      break;
    case 12:
      tmp = d.getMinutes();
      break;
    case 13:
      tmp = d.getSeconds();
      break;
    case 14:
      tmp = d.getMilliseconds();
      break;
    default:
      tmp = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 1)) / 8.64E7) + 1;
      break;
  }
  return (!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE();
};
function Companion_21() {
}
protoOf(Companion_21).bn = function (y, m, d) {
  return new LocalDate(y, m, d);
};
var Companion_instance_21;
function Companion_getInstance_21() {
  return Companion_instance_21;
}
function LocalDate(y, m, d) {
  this.cn_1 = y;
  this.dn_1 = m;
  this.en_1 = d;
}
protoOf(LocalDate).fn = function () {
  var y = this.cn_1;
  var m = this.dn_1 - 1 | 0;
  var d = this.en_1;
  var tmp = Date.UTC(y, m, d) / 8.64E7;
  return numberToLong((!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE());
};
function SystemClock() {
}
protoOf(SystemClock).x1b = function () {
  return numberToLong(window.performance.now());
};
var SystemClock_instance;
function SystemClock_getInstance() {
  return SystemClock_instance;
}
function Raw(text) {
  this.lm_1 = text;
}
protoOf(Raw).mm = function () {
  return this;
};
protoOf(Raw).nm = function () {
  return lines(this.lm_1);
};
function Resources() {
  this.im_1 = HashMap_init_$Create$();
  this.jm_1 = HashMap_init_$Create$();
}
protoOf(Resources).km = function (id) {
  var tmp0_elvis_lhs = this.jm_1.f1(id);
  return new Raw(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs);
};
function put_2($this, k, v) {
  try {
    localStorage.setItem('nightglow.' + $this.e1j_1 + '.' + k, toString_0(v));
  } catch ($p) {
    if ($p instanceof Error) {
      var _unused_var__etf5q3 = $p;
      var tmp0 = Companion_getInstance_22().i1m_1;
      var tmp2 = $this.e1j_1 + '.' + k;
      // Inline function 'kotlin.collections.set' call
      var value = toString_0(v);
      tmp0.v2(tmp2, value);
    } else {
      throw $p;
    }
  }
  return $this;
}
function get($this, k) {
  var tmp;
  try {
    tmp = localStorage.getItem('nightglow.' + $this.b1j_1 + '.' + k);
  } catch ($p) {
    var tmp_0;
    if ($p instanceof Error) {
      var _unused_var__etf5q3 = $p;
      tmp_0 = Companion_getInstance_22().i1m_1.f1($this.b1j_1 + '.' + k);
    } else {
      throw $p;
    }
    tmp = tmp_0;
  }
  return tmp;
}
function Editor(name) {
  this.e1j_1 = name;
}
protoOf(Editor).f1j = function (k, v) {
  return put_2(this, k, v);
};
protoOf(Editor).i1j = function (k, v) {
  return put_2(this, k, v);
};
protoOf(Editor).k1j = function (k, v) {
  return put_2(this, k, v == null ? '' : v);
};
protoOf(Editor).j1m = function (k) {
  try {
    localStorage.removeItem('nightglow.' + this.e1j_1 + '.' + k);
  } catch ($p) {
    if ($p instanceof Error) {
      var _unused_var__etf5q3 = $p;
    } else {
      throw $p;
    }
  }
  Companion_getInstance_22().i1m_1.n3(this.e1j_1 + '.' + k);
  return this;
};
protoOf(Editor).g1j = function () {
};
function Companion_22() {
  Companion_instance_22 = this;
  this.i1m_1 = HashMap_init_$Create$();
}
var Companion_instance_22;
function Companion_getInstance_22() {
  if (Companion_instance_22 == null)
    new Companion_22();
  return Companion_instance_22;
}
function SharedPreferences(name) {
  Companion_getInstance_22();
  this.b1j_1 = name;
}
protoOf(SharedPreferences).k1m = function (k) {
  return !(get(this, k) == null);
};
protoOf(SharedPreferences).c1j = function (k, d) {
  var tmp0_safe_receiver = get(this, k);
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : toIntOrNull(tmp0_safe_receiver);
  return tmp1_elvis_lhs == null ? d : tmp1_elvis_lhs;
};
protoOf(SharedPreferences).l1m = function (k, d) {
  var tmp0_safe_receiver = get(this, k);
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.text.toFloatOrNull' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = toDoubleOrNull(tmp0_safe_receiver);
  }
  var tmp1_elvis_lhs = tmp;
  return tmp1_elvis_lhs == null ? d : tmp1_elvis_lhs;
};
protoOf(SharedPreferences).h1j = function (k, d) {
  var tmp0_safe_receiver = get(this, k);
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = tmp0_safe_receiver === 'true';
  }
  var tmp1_elvis_lhs = tmp;
  return tmp1_elvis_lhs == null ? d : tmp1_elvis_lhs;
};
protoOf(SharedPreferences).j1j = function (k, d) {
  var tmp0_elvis_lhs = get(this, k);
  return tmp0_elvis_lhs == null ? d : tmp0_elvis_lhs;
};
protoOf(SharedPreferences).d1j = function () {
  return new Editor(this.b1j_1);
};
function IntentFilter(action) {
  this.m1m_1 = action;
}
function Companion_23() {
  this.n1m_1 = 'battery';
}
var Companion_instance_23;
function Companion_getInstance_23() {
  return Companion_instance_23;
}
function Intent(extras) {
  this.x1j_1 = extras;
}
protoOf(Intent).y1j = function (k, d) {
  var tmp0_elvis_lhs = this.x1j_1.f1(k);
  return tmp0_elvis_lhs == null ? d : tmp0_elvis_lhs;
};
function Companion_24() {
  this.o1m_1 = 0;
}
var Companion_instance_24;
function Companion_getInstance_24() {
  return Companion_instance_24;
}
function Context() {
  this.em_1 = new Resources();
  this.fm_1 = HashMap_init_$Create$();
  this.gm_1 = -1.0;
  this.hm_1 = false;
}
protoOf(Context).l1j = function (n, mode) {
  // Inline function 'kotlin.collections.getOrPut' call
  var this_0 = this.fm_1;
  var value = this_0.f1(n);
  var tmp;
  if (value == null) {
    var answer = new SharedPreferences(n);
    this_0.v2(n, answer);
    tmp = answer;
  } else {
    tmp = value;
  }
  return tmp;
};
protoOf(Context).w1j = function (r, f) {
  return this.gm_1 < 0 ? null : new Intent(mapOf([to('level', numberToInt(this.gm_1 * 100)), to('scale', 100), to('plugged', this.hm_1 ? 1 : 0)]));
};
function opts($this, p) {
  var o = {};
  var inductionVariable = 0;
  var last = p.length;
  while (inductionVariable < last) {
    var _destruct__k2r9zo = p[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var k = _destruct__k2r9zo.h8();
    var v = _destruct__k2r9zo.i8();
    o[k] = v;
  }
  return o;
}
function _get_h24__e68gtj($this) {
  var tmp0 = $this.ax_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('h24', 1, tmp, DateFormat$_get_h24_$ref_kutppl(), null);
  return tmp0.d1();
}
function Time() {
}
protoOf(Time).cx = function (d) {
  // Inline function 'kotlin.run' call
  var tmp = d.h1m().toLocaleTimeString(undefined, opts(DateFormat_getInstance(), [to('hour', 'numeric'), to('minute', '2-digit')]));
  return (!(tmp == null) ? typeof tmp === 'string' : false) ? tmp : THROW_CCE();
};
function DateFormat$h24$delegate$lambda() {
  var f = function () {
    return Intl.DateTimeFormat(undefined, {hour: 'numeric'}).resolvedOptions();
  }();
  return f.hour12 == false;
}
function DateFormat$_get_h24_$ref_kutppl() {
  return constructCallableReference(function (p0) {
    return _get_h24__e68gtj(p0);
  }, 1, 0, 3);
}
function format$part(j, o) {
  var tmp = j.toLocaleDateString(undefined, opts(DateFormat_getInstance(), o.slice()));
  return (!(tmp == null) ? typeof tmp === 'string' : false) ? tmp : THROW_CCE();
}
function DateFormat$format$lambda($j) {
  return function (it) {
    var tmp;
    switch (it.d1()) {
      case 'EEEE':
        tmp = format$part($j, [to('weekday', 'long')]);
        break;
      case 'EEE':
        tmp = format$part($j, [to('weekday', 'short')]);
        break;
      case 'MMM':
        tmp = format$part($j, [to('month', 'short')]);
        break;
      default:
        var tmp_0 = $j.getDate();
        tmp = ((!(tmp_0 == null) ? typeof tmp_0 === 'number' : false) ? tmp_0 : THROW_CCE()).toString();
        break;
    }
    return tmp;
  };
}
function DateFormat() {
  DateFormat_instance = this;
  var tmp = this;
  tmp.ax_1 = lazy(DateFormat$h24$delegate$lambda);
}
protoOf(DateFormat).b12 = function (c) {
  return _get_h24__e68gtj(this);
};
protoOf(DateFormat).bx = function (c) {
  return new Time();
};
protoOf(DateFormat).n1g = function (l, skeleton) {
  return 'best';
};
protoOf(DateFormat).o1g = function (p, c) {
  return this.r1b(p, new Date_0(c.an_1));
};
protoOf(DateFormat).r1b = function (p, d) {
  var j = d.h1m();
  var tmp;
  if (p === 'best') {
    tmp = format$part(j, [to('weekday', 'short'), to('month', 'short'), to('day', 'numeric')]);
  } else {
    var tmp_0 = Regex_init_$Create$('EEEE|EEE|MMM|d');
    tmp = tmp_0.q6(p, DateFormat$format$lambda(j));
  }
  return tmp;
};
var DateFormat_instance;
function DateFormat_getInstance() {
  if (DateFormat_instance == null)
    new DateFormat();
  return DateFormat_instance;
}
function get_phoneOnly() {
  _init_properties_Main_kt__xi25uv();
  return phoneOnly;
}
var phoneOnly;
function _get_small__bcu2ja($this) {
  var tmp0 = $this.u1m_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('small', 1, tmp, Show$_get_small_$ref_580v0y(), null);
  return tmp0.d1();
}
function now_0($this) {
  return window.performance.now();
}
function kick($this) {
  window.clearTimeout($this.d1n_1);
  window.cancelAnimationFrame($this.e1n_1);
  if (!$this.c1n_1) {
    var tmp = $this;
    var tmp_0 = window;
    tmp.e1n_1 = tmp_0.requestAnimationFrame(Show$kick$lambda($this));
  }
}
function draw($this, at) {
  var n = now_0($this);
  var m = Companion_instance_20.zm().n(12);
  if (!(m === $this.b1n_1)) {
    var first = $this.b1n_1 < 0;
    $this.b1n_1 = m;
    Weather_getInstance().h1n($this.q1m_1);
    $this.t1m_1.g1e();
    var a = $this.r1m_1.n1j();
    if (!first && !$this.f1n_1.matches && ($this.q1m_1.hm_1 || a === 1 || (a === 0 && (m % 5 | 0) === 0))) {
      $this.z1m_1 = n;
      var tmp = $this;
      var tmp0 = $this.y1m_1;
      // Inline function 'kotlin.math.max' call
      var b = n + 9000.0;
      tmp.y1m_1 = Math.max(tmp0, b);
    }
  }
  var gap = n - $this.a1n_1 < 4000 || $this.r1m_1.o1j() ? 15.0 : 31.0;
  if (!($this.v1m_1 === 0.0) && n - $this.v1m_1 < gap) {
    var tmp_0 = $this;
    var tmp_1 = window;
    tmp_0.e1n_1 = tmp_1.requestAnimationFrame(Show$draw$lambda($this));
    return Unit_instance;
  }
  var tmp_2;
  if ($this.v1m_1 === 0.0) {
    tmp_2 = 0.0;
  } else {
    // Inline function 'kotlin.math.min' call
    var b_0 = (n - $this.v1m_1) / 1000;
    tmp_2 = Math.min(0.1, b_0);
  }
  var dt = tmp_2;
  $this.v1m_1 = n;
  var still = $this.t1m_1.q1c_1 === 6 && $this.r1m_1.m1e() === 0;
  var lively = !still && n < $this.y1m_1;
  var tmp_3 = $this;
  var tmp_4;
  if (lively) {
    // Inline function 'kotlin.math.min' call
    var b_1 = $this.x1m_1 + dt * 1.5;
    tmp_4 = Math.min(1.0, b_1);
  } else if (still) {
    tmp_4 = 0.0;
  } else {
    // Inline function 'kotlin.math.max' call
    var b_2 = $this.x1m_1 - dt * 0.7;
    tmp_4 = Math.max(0.0, b_2);
  }
  tmp_3.x1m_1 = tmp_4;
  $this.w1m_1 = $this.w1m_1 + dt * $this.x1m_1;
  if (lively && n - $this.z1m_1 > 26000)
    $this.z1m_1 = n;
  var ev = (n - $this.z1m_1) / 9000.0;
  var moving = lively || $this.x1m_1 > 0.0;
  $this.t1m_1.v1g(moving);
  var tmp_5 = $this.p1m_1.width;
  var tmp_6 = (!(tmp_5 == null) ? typeof tmp_5 === 'number' : false) ? tmp_5 : THROW_CCE();
  var tmp_7 = $this.p1m_1.height;
  $this.t1m_1.y1g($this.s1m_1, tmp_6, (!(tmp_7 == null) ? typeof tmp_7 === 'number' : false) ? tmp_7 : THROW_CCE(), $this.w1m_1, dt * $this.x1m_1, (0.0 <= ev ? ev <= 1.0 : false) ? ev : -1.0, $this.x1m_1);
  if (moving) {
    var tmp_8 = $this;
    var tmp_9 = window;
    tmp_8.e1n_1 = tmp_9.requestAnimationFrame(Show$draw$lambda_0($this));
  } else {
    $this.v1m_1 = 0.0;
    var tmp_10 = $this;
    var tmp_11 = window;
    var tmp_12 = Show$draw$lambda_1($this);
    var tmp_13 = Date.now();
    tmp_10.d1n_1 = tmp_11.setTimeout(tmp_12, (60000 - numberToInt(((!(tmp_13 == null) ? typeof tmp_13 === 'number' : false) ? tmp_13 : THROW_CCE()) % 60000) | 0) + 40 | 0);
  }
}
function Companion_25() {
  this.i1n_1 = 9000.0;
}
var Companion_instance_25;
function Companion_getInstance_25() {
  return Companion_instance_25;
}
function Show$painter$lambda() {
  return Unit_instance;
}
function Show$small$delegate$lambda$lambda() {
  return Unit_instance;
}
function Show$small$delegate$lambda(this$0) {
  return function () {
    var tmp = new Prefs(this$0.q1m_1, 1);
    return new Painter(this$0.q1m_1, tmp, Show$small$delegate$lambda$lambda);
  };
}
function Show$_get_small_$ref_580v0y() {
  return constructCallableReference(function (p0) {
    return _get_small__bcu2ja(p0);
  }, 1, 0, 4);
}
function Show$kick$lambda(this$0) {
  return function (it) {
    draw(this$0, it);
    return Unit_instance;
  };
}
function Show$draw$lambda(this$0) {
  return function (it) {
    draw(this$0, it);
    return Unit_instance;
  };
}
function Show$draw$lambda_0(this$0) {
  return function (it) {
    draw(this$0, it);
    return Unit_instance;
  };
}
function Show$draw$lambda_1(this$0) {
  return function () {
    kick(this$0);
    return Unit_instance;
  };
}
function Show(canvas, ctx) {
  this.p1m_1 = canvas;
  this.q1m_1 = ctx;
  this.r1m_1 = new Prefs(this.q1m_1, 0);
  this.s1m_1 = new Canvas(this.p1m_1.getContext('2d', {alpha: false}), null);
  var tmp = this;
  tmp.t1m_1 = new Painter(this.q1m_1, this.r1m_1, Show$painter$lambda);
  var tmp_0 = this;
  tmp_0.u1m_1 = lazy(Show$small$delegate$lambda(this));
  this.v1m_1 = 0.0;
  this.w1m_1 = 20.0;
  this.x1m_1 = 1.0;
  this.y1m_1 = 0.0;
  this.z1m_1 = 0.0;
  this.a1n_1 = -9999.0;
  this.b1n_1 = -1;
  this.c1n_1 = false;
  this.d1n_1 = 0;
  this.e1n_1 = 0;
  this.f1n_1 = window.matchMedia('(prefers-reduced-motion: reduce)');
  this.g1n_1 = false;
}
protoOf(Show).g1e = function () {
  this.t1m_1.g1e();
  this.j1n();
};
protoOf(Show).j1n = function () {
  this.y1m_1 = this.f1n_1.matches ? 0.0 : this.r1m_1.m1j() === 0 ? 1.7976931348623157E308 : now_0(this) + imul_0(this.r1m_1.m1j(), 60000);
  kick(this);
};
protoOf(Show).k1n = function (v) {
  this.c1n_1 = v;
  if (v) {
    this.t1m_1.v1g(false);
    window.clearTimeout(this.d1n_1);
    window.cancelAnimationFrame(this.e1n_1);
  } else {
    this.v1m_1 = 0.0;
    this.g1e();
  }
};
protoOf(Show).l1n = function (act, x, y) {
  this.a1n_1 = now_0(this);
  this.j1n();
  if (act === 0)
    this.g1n_1 = this.t1m_1.h1h(x, y);
  if (this.g1n_1) {
    this.t1m_1.i1h(act, x, y, this.w1m_1);
  }
  return this.g1n_1 && Scenes_getInstance().oc_1.n(this.t1m_1.q1c_1).k13_1 === 2;
};
protoOf(Show).m1n = function (s) {
  this.t1m_1.p1c_1 = null;
  this.r1m_1.u1j(s == null ? -1 : s);
  this.z1m_1 = now_0(this);
  this.g1e();
};
protoOf(Show).n1n = function (scene, c) {
  _get_small__bcu2ja(this).p1c_1 = scene;
  _get_small__bcu2ja(this).g1e();
  var tmp = _get_small__bcu2ja(this);
  var tmp_0 = new Canvas(c.getContext('2d'), null);
  var tmp_1 = c.width;
  var tmp_2 = (!(tmp_1 == null) ? typeof tmp_1 === 'number' : false) ? tmp_1 : THROW_CCE();
  var tmp_3 = c.height;
  tmp.y1g(tmp_0, tmp_2, (!(tmp_3 == null) ? typeof tmp_3 === 'number' : false) ? tmp_3 : THROW_CCE(), 23.0, 0.0, -1.0, 1.0);
};
function obj(p) {
  _init_properties_Main_kt__xi25uv();
  var o = {};
  var inductionVariable = 0;
  var last = p.length;
  while (inductionVariable < last) {
    var _destruct__k2r9zo = p[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var k = _destruct__k2r9zo.h8();
    var v = _destruct__k2r9zo.i8();
    o[k] = v;
  }
  return o;
}
function main() {
  _init_properties_Main_kt__xi25uv();
  var ctx = new Context();
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$0 = window;
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = get_indices_2(Scenes_getInstance().oc_1);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var inductionVariable = tmp0.t_1;
  var last = tmp0.u_1;
  if (inductionVariable <= last)
    do {
      var element = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var it = element;
      if (!get_phoneOnly().z(it)) {
        destination.e(element);
      }
    }
     while (!(element === last));
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s = destination.g();
  while (_iterator__ex2g4s.h()) {
    var item = _iterator__ex2g4s.i();
    var s = Scenes_getInstance().oc_1.n(item);
    var tmp$ret$6 = obj([to('id', item), to('name', s.g13_1), to('group', Scenes_getInstance().nc_1.n(s.h13_1)), to('about', s.j13_1), to('tint', s.i13_1)]);
    destination_0.e(tmp$ret$6);
  }
  // Inline function 'kotlin.collections.toTypedArray' call
  var tmp$ret$7 = copyToArray(destination_0);
  var tmp = to('scenes', tmp$ret$7);
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_0 = Companion_getInstance_11().c11_1;
  var tmp$ret$8 = copyToArray(this_0);
  var tmp_0 = to('clock', tmp$ret$8);
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_1 = Companion_getInstance_11().d11_1;
  var tmp$ret$9 = copyToArray(this_1);
  var tmp_1 = to('font', tmp$ret$9);
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_2 = Scenes_getInstance().vd_1;
  var tmp$ret$10 = copyToArray(this_2);
  var tmp_2 = to('theme', tmp$ret$10);
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_3 = Scenes_getInstance().ud_1;
  var tmp$ret$11 = copyToArray(this_3);
  var tmp_3 = to('overlay', tmp$ret$11);
  // Inline function 'kotlin.collections.toTypedArray' call
  var this_4 = Scenes_getInstance().xd_1;
  var tmp$ret$12 = copyToArray(this_4);
  var tmp_4 = to('lists', obj([tmp_0, tmp_1, tmp_2, tmp_3, to('season', tmp$ret$12)]));
  var tmp_5 = to('quotes', main$lambda(ctx));
  var tmp_6 = to('logo', main$lambda_0(ctx));
  var tmp_7 = to('picture', main$lambda_1);
  var tmp_8 = to('power', main$lambda_2(ctx));
  tmp$ret$0.Nightglow = obj([tmp, tmp_4, tmp_5, tmp_6, tmp_7, tmp_8, to('start', main$lambda_3(ctx))]);
  window.dispatchEvent(new Event('nightglow'));
}
function main$lambda($ctx) {
  return function (s) {
    // Inline function 'kotlin.collections.set' call
    $ctx.em_1.jm_1.v2('quotes', s);
    return Unit_instance;
  };
}
function main$lambda_0($ctx) {
  return function (i) {
    var tmp0 = $ctx.em_1.im_1;
    var tmp = i.naturalWidth;
    var tmp_0 = (!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE();
    var tmp_1 = i.naturalHeight;
    // Inline function 'kotlin.collections.set' call
    var value = new Bitmap(i, tmp_0, (!(tmp_1 == null) ? typeof tmp_1 === 'number' : false) ? tmp_1 : THROW_CCE());
    tmp0.v2('zeet', value);
    return Unit_instance;
  };
}
function main$lambda_1(kind, i, w, h) {
  _init_properties_Main_kt__xi25uv();
  Pictures_getInstance().o1n(kind, i == null ? null : new Bitmap(i, w, h));
  return Unit_instance;
}
function main$lambda_2($ctx) {
  return function (level, plugged) {
    $ctx.gm_1 = level;
    $ctx.hm_1 = plugged;
    return Unit_instance;
  };
}
function main$lambda$lambda($s) {
  return function () {
    $s.g1e();
    return Unit_instance;
  };
}
function main$lambda$lambda_0(pkg) {
  _init_properties_Main_kt__xi25uv();
  var tmp0 = Scenes_getInstance().fe_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.ie_1 === pkg) {
        tmp$ret$0 = element;
        break $l$block;
      }
    }
    tmp$ret$0 = null;
  }
  var tmp0_safe_receiver = tmp$ret$0;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    window.open(tmp0_safe_receiver.je_1, '_blank', 'noopener');
  }
  return Unit_instance;
}
function main$lambda$lambda_1($s) {
  return function () {
    $s.g1e();
    return Unit_instance;
  };
}
function main$lambda$lambda_2($s) {
  return function () {
    $s.j1n();
    return Unit_instance;
  };
}
function main$lambda$lambda_3($s) {
  return function (v) {
    $s.k1n(v);
    return Unit_instance;
  };
}
function main$lambda$lambda_4($s) {
  return function (a, x, y) {
    return $s.l1n(a, x, y);
  };
}
function main$lambda$lambda_5($s) {
  return function (i) {
    $s.m1n(i);
    return Unit_instance;
  };
}
function main$lambda$lambda_6($s) {
  return function () {
    return $s.t1m_1.q1c_1;
  };
}
function main$lambda$lambda_7($s) {
  return function () {
    var containsUpper = Scenes_getInstance().oc_1.j() - 1 | 0;
    var containsArg = $s.r1m_1.v1j();
    return !(0 <= containsArg ? containsArg <= containsUpper : false);
  };
}
function main$lambda$lambda_8($s) {
  return function (i, c) {
    $s.n1n(i, c);
    return Unit_instance;
  };
}
function main$lambda$lambda_9($s) {
  return function (x, y, shake) {
    $s.t1m_1.m1c_1.cb_1 = x;
    $s.t1m_1.m1c_1.db_1 = y;
    var tmp;
    if (shake > 0) {
      $s.t1m_1.m1c_1.eb_1 = shake;
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function main$lambda$lambda_10($s) {
  return function () {
    return $s.t1m_1.x1g();
  };
}
function main$lambda$lambda_11($ctx) {
  return function (k, d) {
    return $ctx.l1j('aod', 0).j1j(k, d);
  };
}
function main$lambda$lambda_12($ctx, $s) {
  return function (k, v) {
    $ctx.l1j('aod', 0).d1j().k1j(k, v);
    $s.g1e();
    return Unit_instance;
  };
}
function main$lambda$lambda_13($ctx) {
  return function () {
    return Weather_getInstance().r1g($ctx);
  };
}
function main$lambda$lambda_14($ctx) {
  return function (n, done) {
    Weather_getInstance().p1n($ctx, n, done);
    return Unit_instance;
  };
}
function main$lambda$lambda_15($ctx) {
  return function () {
    Weather_getInstance().q1n($ctx);
    return Unit_instance;
  };
}
function main$lambda_3($ctx) {
  return function (canvas) {
    var p = new Prefs($ctx, 0);
    var tmp;
    if (p.q1j(-7) < 0 && $ctx.gm_1 < 0) {
      p.s1j(false);
      tmp = Unit_instance;
    }
    p.r1j(-7, 1);
    var s = new Show(canvas, $ctx);
    var tmp_0 = Weather_getInstance();
    tmp_0.e1f_1 = main$lambda$lambda(s);
    var tmp_1 = s.t1m_1.m1c_1;
    tmp_1.fb_1 = main$lambda$lambda_0;
    s.g1e();
    var tmp_2 = to('load', main$lambda$lambda_1(s));
    var tmp_3 = to('wake', main$lambda$lambda_2(s));
    var tmp_4 = to('hide', main$lambda$lambda_3(s));
    var tmp_5 = to('press', main$lambda$lambda_4(s));
    var tmp_6 = to('pick', main$lambda$lambda_5(s));
    var tmp_7 = to('scene', main$lambda$lambda_6(s));
    var tmp_8 = to('auto', main$lambda$lambda_7(s));
    var tmp_9 = to('thumb', main$lambda$lambda_8(s));
    var tmp_10 = to('tilt', main$lambda$lambda_9(s));
    var tmp_11 = to('wantsTilt', main$lambda$lambda_10(s));
    var tmp_12 = to('get', main$lambda$lambda_11($ctx));
    var tmp_13 = to('set', main$lambda$lambda_12($ctx, s));
    var tmp_14 = to('city', main$lambda$lambda_13($ctx));
    var tmp_15 = to('findCity', main$lambda$lambda_14($ctx));
    return obj([tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, tmp_7, tmp_8, tmp_9, tmp_10, tmp_11, tmp_12, tmp_13, tmp_14, tmp_15, to('clearCity', main$lambda$lambda_15($ctx))]);
  };
}
var properties_initialized_Main_kt_gqj46d;
function _init_properties_Main_kt__xi25uv() {
  if (!properties_initialized_Main_kt_gqj46d) {
    properties_initialized_Main_kt_gqj46d = true;
    phoneOnly = setOf_0([18, 26, 30]);
  }
}
function mainWrapper() {
  main();
}
function System() {
}
protoOf(System).zw = function () {
  return (new Date_0()).g1m_1;
};
protoOf(System).a1c = function (k) {
  return null;
};
var System_instance;
function System_getInstance() {
  return System_instance;
}
function Math_0() {
}
protoOf(Math_0).b1i = function (r) {
  return r * 180 / 3.141592653589793;
};
var Math_instance;
function Math_getInstance() {
  return Math_instance;
}
function clone(_this__u8e3s4) {
  // Inline function 'kotlin.collections.copyOf' call
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.slice();
}
function format(_this__u8e3s4, args) {
  var i = {_v: 0};
  var tmp = Regex_init_$Create$('%(0?)(\\d*)(?:\\.(\\d+))?([dsf%])');
  return tmp.q6(_this__u8e3s4, format$lambda(args, i));
}
function format_0(_this__u8e3s4, l, args) {
  return format(_this__u8e3s4, args.slice());
}
function NotifService() {
  NotifService_instance = this;
  this.h1f_1 = emptyList();
}
var NotifService_instance;
function NotifService_getInstance() {
  if (NotifService_instance == null)
    new NotifService();
  return NotifService_instance;
}
function Phone() {
  this.hx_1 = null;
  this.ix_1 = 'Tap for AlarmMEing';
  this.jx_1 = 'day';
  this.kx_1 = 'hour';
}
protoOf(Phone).i1f = function (c) {
  return null;
};
protoOf(Phone).t1g = function (c) {
  return null;
};
protoOf(Phone).j1g = function (c) {
  return null;
};
protoOf(Phone).e1h = function (c, id) {
  return null;
};
protoOf(Phone).lx = function (c, ms) {
  return DateFormat_getInstance().bx(c).cx(new Date_0(ms));
};
protoOf(Phone).mx = function (ms) {
  return '';
};
protoOf(Phone).y1b = function (c) {
  var n = Companion_instance_20.zm();
  var m = n.n(12) / 60.0;
  return to((n.n(11) + m) / 24.0, m);
};
protoOf(Phone).l1f = function (c) {
  var at = Weather_getInstance().r1n(c);
  var tmp1_elvis_lhs = at == null ? null : at.f8_1;
  var lat = coerceIn(tmp1_elvis_lhs == null ? 38.0 : tmp1_elvis_lhs, -65.0, 65.0) * 3.141592653589793 / 180;
  var tmp = -23.44;
  // Inline function 'kotlin.math.cos' call
  var x = 2 * 3.141592653589793 * (Companion_instance_20.zm().n(6) + 10 | 0) / 365.0;
  var decl = tmp * Math.cos(x) * 3.141592653589793 / 180;
  // Inline function 'kotlin.math.tan' call
  var tmp_0 = -Math.tan(lat);
  // Inline function 'kotlin.math.tan' call
  var tmp$ret$2 = Math.tan(decl);
  // Inline function 'kotlin.math.acos' call
  var x_0 = coerceIn_2(tmp_0 * tmp$ret$2, -0.98, 0.98);
  var half = Math.acos(x_0) * 180 / 3.141592653589793 / 15;
  var tmp_1 = -(new Date()).getTimezoneOffset() / 60;
  var zone = (!(tmp_1 == null) ? typeof tmp_1 === 'number' : false) ? tmp_1 : THROW_CCE();
  var tmp_2 = function () {
    var y = (new Date()).getFullYear();
    return -(new Date()).getTimezoneOffset() > Math.min(-(new Date(y, 0, 1)).getTimezoneOffset(), -(new Date(y, 6, 1)).getTimezoneOffset());
  }();
  var summer = (!(tmp_2 == null) ? typeof tmp_2 === 'boolean' : false) ? tmp_2 : THROW_CCE();
  var noon = !(at == null) ? 12 - at.g8_1 / 15.0 + zone : summer ? 13.0 : 12.0;
  return to(coerceIn(noon - half, 1.0, 11.5), coerceIn(noon + half, 12.5, 23.0));
};
var Phone_instance;
function Phone_getInstance() {
  return Phone_instance;
}
function Now(kind, label, temp, wind, day) {
  this.m13_1 = kind;
  this.n13_1 = label;
  this.o13_1 = temp;
  this.p13_1 = wind;
  this.q13_1 = day;
}
function sp($this, c) {
  return c.l1j('weather', 0);
}
function clock($this) {
  var tmp = Date.now();
  return (!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE();
}
function at($this, c) {
  var tmp0_elvis_lhs = toDoubleOrNull(ensureNotNull(sp($this, c).j1j('at', '0')));
  return tmp0_elvis_lhs == null ? 0.0 : tmp0_elvis_lhs;
}
function get_0($this, u, done) {
  var tmp = window.fetch(u);
  var tmp0 = tmp.then(Weather$get$lambda);
  var tmp2 = Weather$get$lambda_0(done);
  // Inline function 'kotlin.js.then' call
  var onRejected = Weather$get$lambda_1(done);
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  tmp0.then(tmp2, onRejected);
}
function describe($this, code) {
  return code === 0 ? to(0, 'Clear') : code === 1 || code === 2 ? to(1, 'Partly cloudy') : code === 3 ? to(2, 'Cloudy') : code === 45 || code === 48 ? to(3, 'Fog') : (51 <= code ? code <= 57 : false) ? to(4, 'Drizzle') : code === 61 || code === 80 ? to(4, 'Light rain') : (62 <= code ? code <= 67 : false) || (81 <= code ? code <= 82 : false) ? to(4, 'Rain') : (71 <= code ? code <= 77 : false) || (code === 85 || code === 86) ? to(5, 'Snow') : (95 <= code ? code <= 99 : false) ? to(6, 'Thunderstorm') : to(2, 'Cloudy');
}
function Weather$changed$lambda() {
  return Unit_instance;
}
function Weather$get$lambda(it) {
  var tmp;
  if (it.ok) {
    tmp = it.json();
  } else {
    throw Exception_init_$Create$_0('weather');
  }
  return tmp;
}
function Weather$get$lambda_0($done) {
  return function (it) {
    // Inline function 'kotlin.js.asDynamic' call
    $done(it);
    return Unit_instance;
  };
}
function Weather$get$lambda_1($done) {
  return function (it) {
    $done(null);
    return Unit_instance;
  };
}
function Weather$refresh$lambda($c, $place, $s) {
  return function (r) {
    Weather_getInstance().c1f_1 = false;
    var j = r == null ? null : r.current;
    var tmp;
    if (j != null && Weather_getInstance().r1g($c) == $place) {
      $s.d1j().k1j('temp', '' + j.temperature_2m).k1j('code', '' + j.weather_code).i1j('day', j.is_day == 1).k1j('wind', '' + j.wind_speed_10m).k1j('at', '' + clock(Weather_getInstance()));
      tmp = Weather_getInstance().e1f_1();
    }
    return Unit_instance;
  };
}
function invoke$near(v) {
  return '' + round(((!(v == null) ? typeof v === 'number' : false) ? v : THROW_CCE()) * 10) / 10;
}
function Weather$findCity$lambda($done, $c) {
  return function (r) {
    var tmp;
    if (r == null ? null : r.results) {
      tmp = r.results[0];
    } else {
      tmp = null;
    }
    var q = tmp;
    var tmp_0;
    if (q == null) {
      tmp_0 = $done(null);
    } else {
      var tmp_1 = q.name;
      var tmp_2 = (!(tmp_1 == null) ? typeof tmp_1 === 'string' : false) ? tmp_1 : THROW_CCE();
      var tmp1_elvis_lhs = q.admin1;
      var tmp_3 = tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs;
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = listOf_0([tmp_2, (!(tmp_3 == null) ? typeof tmp_3 === 'string' : false) ? tmp_3 : THROW_CCE()]);
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        // Inline function 'kotlin.text.isNotEmpty' call
        if (charSequenceLength(element) > 0) {
          destination.e(element);
        }
      }
      var label = joinToString_0(distinct(destination), ', ');
      sp(Weather_getInstance(), $c).d1j().k1j('place', label).k1j('lat', invoke$near(q.latitude)).k1j('lon', invoke$near(q.longitude)).k1j('at', '0');
      Weather_getInstance().d1f_1 = 0.0;
      Weather_getInstance().c1f_1 = false;
      Weather_getInstance().h1n($c);
      Weather_getInstance().e1f_1();
      tmp_0 = $done(label);
    }
    return Unit_instance;
  };
}
function Weather() {
  Weather_instance = this;
  this.u1e_1 = 0;
  this.v1e_1 = 1;
  this.w1e_1 = 2;
  this.x1e_1 = 3;
  this.y1e_1 = 4;
  this.z1e_1 = 5;
  this.a1f_1 = 6;
  this.b1f_1 = 3600000.0;
  this.c1f_1 = false;
  this.d1f_1 = 0.0;
  var tmp = this;
  tmp.e1f_1 = Weather$changed$lambda;
}
protoOf(Weather).r1g = function (c) {
  return sp(this, c).j1j('place', null);
};
protoOf(Weather).r1n = function (c) {
  // Inline function 'kotlin.let' call
  var it = sp(this, c);
  return it.k1m('lat') ? to(it.l1m('lat', 0.0), it.l1m('lon', 0.0)) : null;
};
protoOf(Weather).u1f = function (c) {
  return sp(this, c).l1m('lat', 1.0) < 0;
};
protoOf(Weather).f1f = function (c) {
  var s = sp(this, c);
  if (this.r1g(c) == null || clock(this) - at(this, c) > 3 * 3600000.0)
    return null;
  var _destruct__k2r9zo = describe(this, s.c1j('code', 0));
  var kind = _destruct__k2r9zo.h8();
  var label = _destruct__k2r9zo.i8();
  var tmp = setOf_0(['US', 'LR', 'BS', 'BZ', 'KY', 'PW']);
  // Inline function 'kotlin.text.uppercase' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$0 = substringAfter(window.navigator.language, _Char___init__impl__6a9atx(45), '').toUpperCase();
  var f = tmp.z(tmp$ret$0);
  var t = s.l1m('temp', 0.0);
  // Inline function 'kotlin.math.roundToInt' call
  var this_0 = f ? t * 1.8 + 32 : t;
  var tmp$ret$2 = roundToInt(this_0);
  return new Now(kind, label, tmp$ret$2, s.l1m('wind', 0.0), s.h1j('day', true));
};
protoOf(Weather).q1n = function (c) {
  sp(this, c).d1j().j1m('place').j1m('lat').j1m('lon').j1m('at');
  this.e1f_1();
};
protoOf(Weather).h1n = function (c) {
  var s = sp(this, c);
  var t = clock(this);
  var place = this.r1g(c);
  if (this.c1f_1 || place == null || t - at(this, c) < 3600000.0 || t - this.d1f_1 < 3600000.0 / 4)
    return Unit_instance;
  this.c1f_1 = true;
  this.d1f_1 = t;
  var tmp0_elvis_lhs = this.r1n(c);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var _destruct__k2r9zo = tmp;
  var lat = _destruct__k2r9zo.h8();
  var lon = _destruct__k2r9zo.i8();
  var tmp_0 = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon + '&current=temperature_2m,weather_code,is_day,wind_speed_10m';
  get_0(this, tmp_0, Weather$refresh$lambda(c, place, s));
};
protoOf(Weather).p1n = function (c, name, done) {
  var tmp = 'https://geocoding-api.open-meteo.com/v1/search?count=1&name=' + encodeURIComponent(name);
  return get_0(this, tmp, Weather$findCity$lambda(done, c));
};
var Weather_instance;
function Weather_getInstance() {
  if (Weather_instance == null)
    new Weather();
  return Weather_instance;
}
function Stored(kind, slot) {
  this.g1g_1 = kind;
  this.h1g_1 = slot;
}
protoOf(Stored).i1g = function () {
  var tmp;
  var tmp0 = Pictures_getInstance().y1f_1;
  // Inline function 'kotlin.collections.contains' call
  // Inline function 'kotlin.collections.containsKey' call
  var key = this.g1g_1;
  if ((isInterface(tmp0, KtMap) ? tmp0 : THROW_CCE()).e1(key)) {
    tmp = this.h1g_1 === 0 || !(this.g1g_1 === 'video');
  } else {
    tmp = false;
  }
  return tmp;
};
function Pictures() {
  Pictures_instance = this;
  this.y1f_1 = HashMap_init_$Create$();
  this.z1f_1 = 0;
}
protoOf(Pictures).o1n = function (kind, b) {
  if (b == null)
    this.y1f_1.n3(kind);
  else {
    // Inline function 'kotlin.collections.set' call
    this.y1f_1.v2(kind, b);
  }
  this.z1f_1 = this.z1f_1 + 1 | 0;
};
protoOf(Pictures).d1g = function (c, slot) {
  return new Stored('photo', slot);
};
protoOf(Pictures).b1g = function (c, slot) {
  return new Stored(slot === 0 ? 'sticker' : 'none', slot);
};
protoOf(Pictures).f1g = function (c, slot) {
  return new Stored('video', slot);
};
protoOf(Pictures).a1g = function (c, slot) {
  return '' + this.z1f_1;
};
protoOf(Pictures).c1g = function (f) {
  return this.y1f_1.f1(f.g1g_1);
};
protoOf(Pictures).e1g = function (c) {
  return emptyList();
};
var Pictures_instance;
function Pictures_getInstance() {
  if (Pictures_instance == null)
    new Pictures();
  return Pictures_instance;
}
function VideoFeed$play$lambda(_unused_var__etf5q3) {
  return null;
}
function VideoFeed(file, fresh) {
  this.w1a_1 = fresh;
  this.x1a_1 = ensureNotNull(Pictures_getInstance().y1f_1.f1(file.g1g_1));
  this.y1a_1 = false;
  this.z1a_1 = 0;
}
protoOf(VideoFeed).w1g = function (go) {
  if (go === this.y1a_1)
    return Unit_instance;
  this.y1a_1 = go;
  if (go) {
    this.x1a_1.u13_1.play().catch(VideoFeed$play$lambda);
  } else
    this.x1a_1.u13_1.pause();
};
protoOf(VideoFeed).a1b = function () {
  var tmp = this.x1a_1.u13_1.readyState;
  if (((!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE()) < 2)
    return null;
  this.x1a_1.d1m();
  return this.x1a_1;
};
protoOf(VideoFeed).ln = function () {
  return this.w1g(false);
};
function format$lambda($args, $i) {
  return function (m) {
    var _destruct__k2r9zo = m.k7();
    // Inline function 'kotlin.text.Destructured.component1' call
    var zero = _destruct__k2r9zo.ba_1.j7().n(1);
    // Inline function 'kotlin.text.Destructured.component2' call
    var wide = _destruct__k2r9zo.ba_1.j7().n(2);
    // Inline function 'kotlin.text.Destructured.component3' call
    var places = _destruct__k2r9zo.ba_1.j7().n(3);
    // Inline function 'kotlin.text.Destructured.component4' call
    var kind = _destruct__k2r9zo.ba_1.j7().n(4);
    var tmp;
    if (kind === '%') {
      tmp = '%';
    } else {
      var _unary__edvuaz = $i._v;
      $i._v = _unary__edvuaz + 1 | 0;
      var v = $args[_unary__edvuaz];
      var tmp_0;
      if (kind === 'f') {
        var n = numberToDouble(isNumber(v) ? v : THROW_CCE());
        var tmp0_elvis_lhs = toIntOrNull(places);
        var p = tmp0_elvis_lhs == null ? 6 : tmp0_elvis_lhs;
        var tmp_1 = n.toFixed(p);
        tmp_0 = (!(tmp_1 == null) ? typeof tmp_1 === 'string' : false) ? tmp_1 : THROW_CCE();
      } else {
        tmp_0 = toString_0(v);
      }
      var s = tmp_0;
      var tmp1_elvis_lhs = toIntOrNull(wide);
      tmp = padStart(s, tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs, zero === '0' ? _Char___init__impl__6a9atx(48) : _Char___init__impl__6a9atx(32));
    }
    return tmp;
  };
}
//region block: post-declaration
protoOf(InternalHashMap).x3 = containsAllEntries;
protoOf(findNext$1).k7 = get_destructured;
//endregion
//region block: init
Companion_instance = new Companion();
Unit_instance = new Unit();
_stableSortingIsSupported = null;
Companion_instance_2 = new Companion_2();
Companion_instance_4 = new Companion_4();
Companion_instance_5 = new Companion_5();
Companion_instance_6 = new Companion_6();
EmptyIterator_instance = new EmptyIterator();
Companion_instance_10 = new Companion_10();
State_instance = new State();
UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
Companion_instance_14 = new Companion_14();
Color_instance = new Color();
Companion_instance_17 = new Companion_17();
BitmapFactory_instance = new BitmapFactory();
Companion_instance_18 = new Companion_18();
Companion_instance_20 = new Companion_20();
Companion_instance_21 = new Companion_21();
SystemClock_instance = new SystemClock();
Companion_instance_23 = new Companion_23();
Companion_instance_24 = new Companion_24();
Companion_instance_25 = new Companion_25();
System_instance = new System();
Math_instance = new Math_0();
Phone_instance = new Phone();
//endregion
mainWrapper();

//# sourceMappingURL=nightglow.mjs.map
