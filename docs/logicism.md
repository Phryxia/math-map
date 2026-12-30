# 논리주의

# 개요

**논리주의(logicism)** 는 수학이, 적어도 산술이, 논리로 환원된다는 주장이다. $2+2=4$ 가 왜 참인지 물으면 덧셈의 정의로 답할 수 있지만, 그 정의에 쓰인 수 $2$ 와 $4$ 자체가 무엇인지는 답이 남는다. 논리주의는 수를 "그 개념에 속하는 대상이 몇 개인가" 같은 논리적 개념으로 정의하고, 산술의 정리를 논리 법칙만으로 증명해 이 물음에 답하려 한다.

# 직관

"수 3 이란 무엇인가" 에 답하려면 3 을 무엇에 대해 말하는지부터 봐야 한다. "마구간에 말이 세 마리 있다" 에서 말 한 마리는 셋이 아니므로 3 은 말 각각의 성질이 아니다. 3 은 "마구간의 말임" 이라는 개념의 성질이다. 논리주의는 이렇게 수를 대상이 아니라 개념에 붙인다.

그다음 물음은 두 개념이 언제 같은 수를 가지느냐다. 마구간에 안장이 걸려 있으면, 말 한 마리와 안장 하나를 짝지어 남는 말도 남는 안장도 없을 때 수를 세지 않고도 개수가 같다. 이 짝짓기를 전단사 [함수](functions.md)로 쓴 것이 동수성이다. 두 직선이 평행하다는 관계에서 "직선의 방향" 을 [동치류](equivalence-relations.md)로 얻듯이, 동수성에서 수라는 대상을 얻는다.

# 정의

## 동수성

**동수성(equinumerosity)** 은 두 개념 $F$, $G$ 사이의 관계로, $F$ 에 속하는 대상과 $G$ 에 속하는 대상을 하나씩 짝짓는 관계 $R$ 가 존재한다는 것이다.

$$
F \approx G \thickspace:\iff\thickspace \exists R\thinspace\big\lbrack\thinspace \forall x\thinspace\big(Fx\to\exists! y\thinspace(Gy\wedge Rxy)\big) \wedge \forall y\thinspace\big(Gy\to\exists! x\thinspace(Fx\wedge Rxy)\big)\thinspace\big\rbrack
$$

여기서 $\exists! y\thinspace\varphi(y)$ 는 $\varphi$ 를 만족하는 $y$ 가 꼭 하나 있다는 뜻이다. 이 식은 관계 변항 $R$ 에 대한 한정사(quantifier)를 쓰므로 2차 논리(second-order logic)의 식이다. 2차 논리는 [1차 논리](first-order-logic.md)에 개념과 관계를 가리키는 변항과 그 변항에 대한 한정사를 더한 것이고, 집합론의 공리는 쓰지 않는다.

예. $F$ 를 "마구간의 말임", $G$ 를 "걸린 안장임" 이라 하고 말이 $a,b,c$, 안장이 $s_1,s_2,s_3$ 라 하자. $R$ 을 $a$ 와 $s_1$, $b$ 와 $s_2$, $c$ 와 $s_3$ 사이에서만 성립하는 관계로 잡는다. 말 $a,b,c$ 마다 $R$ 로 이어진 안장이 꼭 하나씩 있으므로 첫째 연언지가 성립하고, 안장 $s_1,s_2,s_3$ 마다 이어진 말이 꼭 하나씩 있으므로 둘째 연언지도 성립한다. 그래서 $F\approx G$ 다. 말 $c$ 를 뺀 개념 " $a$ 이거나 $b$ 임" 과 $G$ 는 어떤 $R$ 로도 이어진 말이 없는 안장이 남아 둘째 연언지가 실패하므로 동수가 아니다.

## Hume 원리

**Hume 원리(Hume's principle)** 는 개념 $F$ 마다 대상 $\char35{}F$ 를 하나씩 대응시키는 연산 $\char35{}$ 에 대해 다음이 성립한다는 공리다. $\char35{}F$ 를 $F$ 의 수라 한다.

$$
\char35{}F = \char35{}G \iff F \approx G
$$

예. 앞 절의 "마구간의 말임" $F$ 와 "걸린 안장임" $G$ 는 동수이므로 $\char35{}F=\char35{}G$ 이고, 이 대상이 셋이라는 수다.

Hume 원리처럼 새 대상의 동일성을 이미 있는 동치관계로 정하는 원리를 **추상화 원리(abstraction principle)** 라 한다. 직관 절의 방향도 추상화 원리로 주어진다. 직선 $l$, $m$ 의 방향 $d(l)$, $d(m)$ 은 $d(l)=d(m)\iff l\parallel m$ 을 만족한다.

## 기본 법칙 V

**기본 법칙 V(Basic Law V)** 는 개념 $F$ 마다 대상 $\mathrm{ext}(F)$ 를 대응시키는 연산에 대해 다음이 성립한다는 공리다. $\mathrm{ext}(F)$ 를 $F$ 의 **외연(extension)** 또는 값범위(value-range)라 한다.

$$
\mathrm{ext}(F) = \mathrm{ext}(G) \iff \forall x\thinspace(Fx \leftrightarrow Gx)
$$

예. 마구간의 말이 모두 갈색이면 "마구간의 말임" 과 "마구간의 갈색 말임" 은 같은 대상에 대해 참이므로 외연이 같다. "마구간의 말임" 과 "걸린 안장임" 은 동수라서 수가 같지만, 말 $a$ 가 앞의 개념에만 속하므로 외연은 다르다. 동수성은 개념을 속하는 대상의 개수로만 가르고, 외연의 동일성은 속하는 대상까지 가른다.

## Frege 의 수 정의

기본 법칙 V 를 받으면 연산 $\char35{}$ 를 외연으로 정의할 수 있다. $\lambda x.\thinspace\varphi(x)$ 는 $\varphi(x)$ 가 참인 대상 $x$ 에 대해 참인 개념이다. 외연은 대상이므로, $F$ 와 동수인 개념을 직접 모으지 않고 그 개념들의 외연을 모은다.

$$
\char35{}F \thickspace:=\thickspace \mathrm{ext}\big(\lambda x.\thinspace \exists G\thinspace(x=\mathrm{ext}(G)\wedge G\approx F)\big)
$$

$F$ 의 수는 $F$ 와 동수인 개념들의 외연을 모은 외연이다[^1]. 말 세 마리에 대한 $F$ 의 수에는 "걸린 안장임" 의 외연이 들어 있다. 영은 다음으로 정의한다.

$$
0 := \char35{}\big(\lambda x.\thinspace x \ne x\big)
$$

자기 자신과 다른 대상은 없으므로 $0$ 은 대상이 하나도 속하지 않는 개념의 수다. "마구간의 말이면서 안장임" 도 속하는 대상이 없으므로 그 수는 $0$ 이다.

**후속자(successor)** 관계는 다음으로 정의한다.

$$
S(m,n) \thickspace:\iff\thickspace \exists F\thinspace\exists x\thinspace\big\lbrack\thinspace Fx \wedge n=\char35{}F \wedge m=\char35{}\big(\lambda y.\thinspace Fy\wedge y\ne x\big)\thinspace\big\rbrack
$$

$n$ 이 $m$ 의 후속자라는 것은 $n$ 이 어떤 개념의 수이고 그 개념에서 대상 하나를 뺀 개념의 수가 $m$ 이라는 것이다. "마구간의 말임" 에서 말 $c$ 를 빼면 " $a$ 이거나 $b$ 임" 이 남으므로 셋은 둘의 후속자다.

$n$ 이 **자연수(natural number)** 라는 것은 $0$ 이 속하고 후속자로 닫힌 모든 개념에 $n$ 이 속한다는 것이다.

$$
\mathbb N(n) \thickspace:\iff\thickspace \forall P\thinspace\big\lbrack\thinspace P0 \wedge \forall m\thinspace\forall k\thinspace\big(Pm\wedge S(m,k)\to Pk\big) \to Pn\thinspace\big\rbrack
$$

이 정의는 관계 $S$ 의 조상(ancestral)을 2차 논리로 쓴 것이다. 말 하나인 개념의 수를 $1$, 말 둘인 개념의 수를 $2$ 라 하자. 말을 하나씩 빼 가면 $S(2,3)$, $S(1,2)$, $S(0,1)$ 이 차례로 성립한다. 개념 $P$ 가 $0$ 을 포함하고 후속자로 닫혀 있으면 $P0$ 에서 $P1$, $P2$, $P3$ 이 차례로 나온다. 그래서 셋은 자연수다.

# 성질

## Russell 역설

**정리.** 2차 논리에서 기본 법칙 V 는 모순이다. 이 모순을 Russell 역설(Russell's paradox)이라 한다.

*증명의 요지.* 기본 법칙 V 는 서로 다른 개념마다 서로 다른 외연을 요구한다. 개념은 대상들의 부분모임만큼 많고 외연은 대상이므로, 멱집합에서 원래 영역으로 가는 단사가 있어야 한다. Cantor 의 대각선 논법(diagonal argument)이 이것을 금지한다.

구체적으로, 대상 $y$ 가 외연 $x$ 에 속한다는 것을 $\exists G\thinspace(x=\mathrm{ext}(G)\wedge Gy)$ 로 정의한다. 개념 $R$ 을 "어떤 $G$ 의 외연이면서 $G$ 에 속하지 않는다" 로 두고 $r=\mathrm{ext}(R)$ 라 하자. 기본 법칙 V 에 따라 $r$ 이 $\mathrm{ext}(G)$ 와 같은 $G$ 는 $R$ 과 같은 대상에 대해 참이므로, $Rr$ 이면 $\neg Rr$ 이고 $\neg Rr$ 이면 $Rr$ 이다.

Frege 는 기본 법칙 V 로 수의 정의를 형식화했고, Russell 이 편지로 이 모순을 알렸다. Frege 는 부록에서 기본 법칙 V 의 수정안을 제시했으나, 그 수정안도 받아들일 수 없는 결과를 낳는다는 것이 뒤에 밝혀졌다[^1].

## Frege 정리

Frege 의 도출에서 기본 법칙 V 는 Hume 원리를 이끌어 내는 데만 쓰이고, 그 뒤로는 Hume 원리만 사용된다[^1].

**정리(Frege 정리, Frege's theorem).** 2차 논리에 Hume 원리를 공리로 더한 체계(Frege 산술, Frege arithmetic)에서 Dedekind–[Peano 공리](peano-axioms.md)를 모두 도출할 수 있다[^1].

*증명의 요지.* 0 과 후속자를 정의 절처럼 정의한다. 후속자의 단사성과 "0 은 어떤 수의 후속자가 아니다"는 동수성의 성질에서 나온다. [수학적 귀납법](mathematical-induction.md)은 자연수를 조상으로 정의한 방식에서 바로 증명된다.

Peano 공리에서는 귀납법이 공리이지만, Frege 산술에서는 정리다. 가장 섬세한 부분은 모든 수가 후속자를 가진다는 주장이다.

Frege 는 "0 부터 $n$ 까지의 수들"이라는 개념을 만들어 그 수를 취해 새 대상을 확보한다. 수 자신을 세는 대상으로 다시 쓰므로 무한 공리를 따로 요구하지 않는다.

**정리.** Frege 산술의 무모순성 강도는 2차 Peano 산술, 곧 [2차 산술](second-order-arithmetic.md)과 같다[^2]. Boolos 는 Frege 산술의 모형을 주었다[^2].

그래서 2차 산술이 무모순이면 Hume 원리를 더한 체계도 무모순이고, 모순은 외연 쪽에서 왔다.

## Principia 의 유형 이론

Russell 과 Whitehead 는 다른 길을 택했다. 역설의 원인을 자기 지시적 정의, 곧 악순환(vicious circle)으로 보고, 대상과 개념을 유형으로 층층이 나누는 유형 이론(type theory)으로 "개념은 자기 자신에 적용될 수 없다"를 문법 차원에서 막았다. 여기에 같은 유형 안에서도 정의의 복잡도에 따라 단계를 나누는 분지(ramified) 구조를 더했다[^2].

분지 구조 때문에 [실수](real-numbers.md)의 상한 존재 같은 해석학의 기본 정리가 도출되지 않는다. Russell 과 Whitehead 는 이를 피하려고 환원 공리(axiom of reducibility)를 도입했다. 산술을 얻으려면 무한 공리(axiom of infinity)가, [기수](cardinality.md) 이론을 얻으려면 [선택공리](axiom-of-choice.md)에 해당하는 곱셈 공리(multiplicative axiom)가 필요했다. 이 셋은 논리 법칙이라기보다 존재 가정에 가까우므로[^2] "수학은 논리다"라는 주장이 "수학은 논리와 몇 개의 존재 가정이다"로 약해졌다.

## 신논리주의

신논리주의(neo-logicism)는 Wright 가 1983년에, 이후 Hale 과 함께 제안한 입장으로, Frege 정리에서 출발해 프로그램을 재건하려 한다. 요지는 기본 법칙 V 를 버리고 Hume 원리를 직접 공리로 채택하는 것이다. Hume 원리가 수 개념에 대한 분석적 진리(analytic truth)이거나 적어도 수 개념을 구성하는 정의(constitutive definition)라면, 산술의 인식론적 지위가 그로부터 설명된다는 주장이다[^2].

주요 반론은 셋이다.

**Caesar 문제(Caesar problem).** Hume 원리에서 나오는 것은 수와 수를 비교하는 법뿐이고, "Julius Caesar 는 수 3 인가" 같은 물음의 답은 나오지 않는다. 대상의 동일성 조건을 온전히 규정하지 못한다면 대상을 도입한 것이라 할 수 있는가.

**나쁜 동반자 문제(bad company problem).** Hume 원리와 기본 법칙 V 는 형태가 같다. 하나는 무모순이고 하나는 모순이다. 형태만으로는 둘을 구별하지 못하므로, 좋은 추상화 원리와 나쁜 추상화 원리를 가르는 기준이 별도로 필요하고 그 기준 자체가 논리적이어야 한다. 각각은 무모순이면서 서로 양립 불가능한 추상화 원리 쌍도 있다[^2].

**2차 논리의 지위.** Frege 정리는 2차 논리를 필요로 한다. 1차 논리는 완전성, 콤팩트성, [Löwenheim–Skolem 정리](lowenheim-skolem.md)를 모두 만족하지만, 2차 논리는 표준 의미론(standard semantics)에서 셋을 모두 잃는다. 2차 논리는 집합론을 다른 이름으로 쓴 것이라는 비판이 있다. 2차 논리가 논리가 아니라면 논리주의의 환원이 논리에 기댄 것이 아니다.

## Gödel 이후

[Gödel 불완전성 정리](godel-incompleteness.md)는 논리주의에도 타격을 준다. 무모순이고 재귀적으로 열거되는(recursively enumerable) 공리계는 산술의 참인 문장을 모두 증명하지 못하므로, "모든 산술적 진리는 논리적 진리"라는 강한 논리주의를 유지하기 어렵다. 다만 2차 논리의 표준 의미론에서는 2차 Peano 산술이 표준 모형을 유일하게 고정하므로, 모든 산술 문장 $\varphi$ 에 대해 2차 Peano 산술이 $\varphi$ 나 $\neg\varphi$ 를 의미론적으로 함의한다. 이 함의를 모두 포착하는 증명 체계는 없다. 이 차이를 어떻게 평가하느냐에서 논리주의 평가가 갈린다.

## 무한 공리 없이 얻는 무한

Hume 원리는 유한 영역에서 성립할 수 없다. 영역의 대상이 $k$ 개이면 동수성으로 갈린 개념의 무리는 속하는 대상이 $0,1,\dots,k$ 개인 $k+1$ 개인데, $\char35{}$ 는 이들을 서로 다른 대상에 보내야 하기 때문이다.

Frege 는 수 자신을 세어지는 대상으로 썼다. "0 부터 $n$ 까지"라는 개념의 수가 $n$ 의 후속자이므로 대상의 공급이 끊기지 않는다. Hume 원리는 이렇게 무한 공리 없이 무한을 얻고, Principia 는 무한 공리를 따로 요구했다.

# 활용

## 집합론과의 관계

기본 법칙 V 의 실패는 "모든 개념에 외연이 있다"는 무제한 내포 원리(unrestricted comprehension)를 버려야 한다는 교훈으로 이어졌다. [ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel 집합론에 선택공리를 더한 것)의 분리 공리꼴(axiom schema of separation)은 이미 있는 집합 안에서만 부분집합을 만들도록 제한해 같은 문제를 피한다. 논리주의가 실패한 자리에 공리적 [집합론](sets.md)이 들어섰지만, 그 대가로 집합 존재 주장들은 논리적 진리라는 지위를 잃었다.

## 플라톤주의와의 비교

논리주의는 수가 논리적 대상이라고 주장한다는 점에서 [수학적 플라톤주의](mathematical-platonism.md)와 겹치면서도 다르다. 플라톤주의에서 수학적 대상은 독립적으로 존재하지만 어떻게 그것을 인식하는지 설명하기 어렵다. 논리주의는 그 인식론적 부담을 논리로 옮겨 해결하려 한다. 추상화 원리가 대상을 추가 가정 없이 준다는 신논리주의의 주장이 정확히 이 전략이다.

[수학적 구조주의](mathematical-structuralism.md)와의 차이는 더 선명하다. 구조주의는 수가 무엇인지 묻지 말고 구조 안의 자리로 보라고 한다. 이 관점에서 Caesar 문제는 애초에 잘못된 질문이다. 반대로 논리주의는 수를 특정한 대상으로 지목하려 하므로 그 질문에 답할 의무를 진다.

논리주의와 [직관주의](intuitionism.md), [형식주의와 Hilbert 프로그램](formalism-hilbert-program.md)이 20세기 초 기초론의 세 갈래다. Russell 역설이 드러난 뒤 세 입장은 각자 역설을 피하는 길을 내놓았다.

## 기술적 유산

양화 논리의 형식 체계, 관계의 조상으로 쓰는 귀납적 정의, 동치관계에서 대상을 얻는 추상화 기법이 Frege 에서 나왔다[^2]. 좋은 추상화 원리와 나쁜 추상화 원리를 가르는 일반 기준은 아직 없다. Wright 는 Hume 원리를 셀 수 있는 종류의 개념으로 제한하자고 제안했다[^2].

[^1]: Edward N. Zalta, "Frege's Theorem and Foundations for Arithmetic", Stanford Encyclopedia of Philosophy, https://plato.stanford.edu/entries/frege-theorem/
[^2]: Neil Tennant, "Logicism and Neologicism", Stanford Encyclopedia of Philosophy, https://plato.stanford.edu/entries/logicism/

# 연관 문서

## 선수지식

- [수학적 플라톤주의](mathematical-platonism.md)
- [1차 논리](first-order-logic.md)
- [수학기초론 개관](foundations-overview.md)

## 더 알아보기

아직 연결한 문서가 없다.

#philosophy_of_math #foundations
