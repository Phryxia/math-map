# 직관주의

# 개요

**직관주의(intuitionism)** 는 수학적 대상을 정신의 구성으로 보고 구성적 증명만 인정하는 입장이다.

"이 방정식에 해가 존재한다" 의 증명은 두 종류다. 해를 실제로 만들어 보이는 것과, 해가 없다고 가정해 모순을 이끄는 것이다. 고전 논리는 둘을 같게 취급하지만 후자는 존재를 알려 주면서 무엇인지는 알려 주지 않는다. 직관주의는 존재를 주장하려면 해를 만드는 방법을 제시해야 한다고 보고, 그런 증명만 허용하는 논리를 쓴다.

# 직관

[무리수](irrational-numbers.md) $a$, $b$ 가운데 $a^b$ 가 유리수인 쌍이 있는가. $\sqrt2^{\sqrt2}$ 가 유리수이면 $a=b=\sqrt2$ 가 그런 쌍이다. 유리수가 아니면 $a=\sqrt2^{\sqrt2}$, $b=\sqrt2$ 로 두어 $a^b=(\sqrt2^{\sqrt2})^{\sqrt2}=\sqrt2^{\sqrt2\cdot\sqrt2}=\sqrt2^{2}=2$ 가 된다. 어느 경우든 쌍은 있지만, 이 증명은 두 쌍 가운데 어느 것인지 알려 주지 않는다. 증명이 쓴 것은 " $\sqrt2^{\sqrt2}$ 는 유리수이거나 유리수가 아니다", 곧 $P\lor\lnot P$ 꼴의 배중률(law of excluded middle)이다.

고전적 그림에서 명제는 아는지와 무관하게 이미 참이거나 거짓이고, [Goldbach 추측](goldbach-conjecture.md)도 지금 둘 중 하나다. 직관주의에서는 증명을 얻기 전까지 그 명제가 아무 진리값도 갖지 않는다.

그래서 $P \lor \lnot P$ 를 일반 원리로 주장할 수 없다. 이 식을 주장하려면 둘 중 어느 쪽인지를 제시해야 하는데 미해결 명제에 대해서는 그럴 수 없다.

직관주의는 이 구별을 수학의 토대로 삼는다. 수학적 대상은 수학자의 정신이 시간 안에서 수행하는 구성의 산물이고, 존재한다는 것은 구성을 제시했다는 뜻이며, 참이라는 것은 증명을 가졌다는 뜻이다. 이 입장을 형식 체계로 옮긴 것이 직관주의 논리(intuitionistic logic)이고, [증명](proofs.md)의 추론 규칙에서 배중률과 이중부정 제거를 덜어 낸 체계다.

# 정의

## Brouwer 의 두 행위

직관주의를 세우는 두 결정을 Brouwer 의 두 행위(two acts of intuitionism)라 부른다. 첫째 행위는 수학을 언어와 논리에서 분리하고 시간 경험의 원초적 직관 위에 세우는 것이다. 한 순간이 둘로 나뉘는 경험에서 둘이 나오고 이를 반복해 자연수가 나온다. 수학은 이 정신적 구성이지 그것을 적은 기호가 아니다.

둘째 행위는 이미 구성된 대상들의 무한 수열을 새 대상으로 허용하는 것이다. 수열은 법칙으로 완전히 결정되지 않아도 되고 각 시점에 유한한 항만 정해져 있으면 된다. 여기서 선택수열과 연속체가 나온다.[^1]

## BHK 해석

BHK 해석(Brouwer–Heyting–Kolmogorov interpretation)은 증명의 의미를 연결사마다 무엇을 제시해야 증명이 되는가로 규정한다.

| 명제 | 증명이 제시해야 하는 것 |
|---|---|
| $A \land B$ | $A$ 의 증명과 $B$ 의 증명 |
| $A \lor B$ | 어느 쪽인지의 지정과 그쪽의 증명 |
| $A \to B$ | $A$ 의 증명을 $B$ 의 증명으로 바꾸는 구성 |
| $\lnot A$ | $A$ 의 증명에서 모순을 얻는 구성, 곧 $A \to \bot$ |
| $\exists x \in D.\quad A(x)$ | 원소 $d \in D$ 와 $A(d)$ 의 증명 |
| $\forall x \in D.\quad A(x)$ | 각 $d \in D$ 에 $A(d)$ 의 증명을 주는 구성 |

$\exists n\in\mathbb N.\thinspace(n\gt 3\land n \text{ 은 소수})$ 의 증명은 $5$ 와 " $5\gt 3$ 이고 $5$ 는 소수" 의 증명이다. 직관 절의 증명은 $A \lor B$ 에서 어느 쪽인지 지정하지 못하므로 이 해석에서 증명이 아니다. 같은 이유로 $A \lor \lnot A$ 를 일반적으로 주장할 수 없다.

각 줄은 타입에 대응한다([Curry–Howard 대응](curry-howard.md)). $\land$ 는 곱타입, $\lor$ 는 합타입, $\to$ 는 함수타입, $\lnot A$ 는 $A\to\bot$ 함수타입, $\exists$ 는 의존합, $\forall$ 는 의존곱에 대응하고, 증명이 그 타입의 값이다.

이 해석은 구성이라는 말을 형식적으로 정의하지 않으므로 완결된 의미론이 아니다. 구성을 프로그램 번호로 정한 형식화가 [Kleene 실현성](kleene-realizability.md)이다. 반례 제시 도구는 [Kripke 의미론](kripke-semantics.md)이 제공한다.

## 부정과 채택하지 않는 규칙

부정은 별도의 진릿값 연산이 아니라 함의로 정의한다.

$$
\neg A:=A\to\bot
$$

$\bot$ 에서는 무엇이든 따라 나온다는 폭발 규칙(ex falso quodlibet)은 유지한다. 이것을 버리면 최소논리(minimal logic)가 되며 별개의 체계다.

자연연역(natural deduction)은 연결사마다 그 연결사를 만드는 도입 규칙과 쓰는 제거 규칙을 두는 증명 체계다. 직관주의 자연연역은 이 규칙들을 쓰되 다음을 모든 $A$ 에 대한 일반 규칙으로 채택하지 않는다.

$$
A\lor\neg A,\qquad \neg\neg A\to A
$$

두 규칙은 서로 동치이고 [Peirce 법칙](peirce-law.md) $((A \to B) \to A) \to A$ 와, $\neg A$ 에서 모순을 얻어 $A$ 를 결론하는 귀류법도 마찬가지다. 이 중 하나를 더하면 고전 논리가 복원된다. $A$ 를 가정해 모순을 얻고 $\neg A$ 를 결론하는 것은 $\neg$ 의 정의 그대로이므로 직관주의에서도 된다.

## 선택수열과 연속성 원리

직관주의는 자연수 전체를 완결된 집합이 아니라 언제까지나 이어 갈 수 있는 구성 과정으로 본다. 다음 항이 미리 정해져 있지 않아도 되고, 각 시점에 유한한 앞부분만 정해진 자연수의 무한 수열을 **선택수열(choice sequence)** 이라 하고, [실수](real-numbers.md)는 점점 좁아지는 유리수 구간의 선택수열로 나타낸다.[^1] 동전을 던질 때마다 다음 항을 정하는 수열은 선택수열이고, 어느 시점에도 그 수열을 정하는 법칙은 없다.

$\alpha$ 가 자연수의 선택수열이면 어느 시점에도 $\alpha$ 의 유한한 앞부분만 알려져 있으므로 $\alpha$ 에 대한 판단도 그 앞부분만으로 내려져야 한다. 이것이 연속성 원리다. 아래 식에서 $\alpha$, $\beta$ 는 선택수열, $A(\alpha,n)$ 은 수열과 자연수에 대한 조건이고, $\bar\alpha m$ 은 $\alpha$ 의 첫 $m$ 항이다.

$$
\forall\alpha\thinspace\exists n\thinspace A(\alpha,n)\quad\Longrightarrow\quad\forall\alpha\thinspace\exists m\thinspace\exists n\thinspace\forall\beta\thinspace\big(\bar\alpha m=\bar\beta m\to A(\beta,n)\big)
$$

모든 수열에 대해 $n$ 을 정해 주는 방법이 있으면, 그 $n$ 은 수열의 첫 $m$ 항만 보고 정해지고 첫 $m$ 항이 같은 수열 $\beta$ 에도 그대로 맞는다는 뜻이다. 예로 $A(\alpha,n)$ 이 " $n=\alpha(0)$ " 이면 $m=1$ 로 잡으면 된다.

# 성질

## 이중부정

$A$ 를 가정하고 $\neg A$ 도 가정하면 정의에 따라 모순이므로 $A \to \neg\neg A$ 는 증명된다. 역방향은 일반적으로 증명되지 않는다.

배중률 자체를 쓰지 않고도 그 이중부정은 증명된다.

$$
\neg\neg(A\lor\neg A)
$$

$A \lor \neg A$ 가 모순을 낳는다고 가정하자. $A$ 를 가정하면 왼쪽 선택으로 모순이므로 $\neg A$ 를 얻고, 이 $\neg A$ 를 오른쪽 선택으로 쓰면 다시 모순이다. 여기서 이중부정을 제거해 배중률로 가는 단계를 직관주의가 채택하지 않는다.

## 결정가능 명제

판정 절차가 있는 명제에는 배중률이 성립한다. 자연수가 짝수인지는 나눠 보면 알 수 있으므로 그 명제에 대해 $P \lor \lnot P$ 를 구성할 수 있다. 배중률을 일반 규칙으로 쓰지 못하는 것은 확인 절차가 없는 명제, 주로 무한을 다루는 명제에서다.

## 고전 논리와의 관계

규칙이 부분집합이므로 직관주의적으로 증명한 명제는 고전 논리에서도 증명된다. 역은 성립하지 않는다.

$\vdash_{\text{cl}}A$ 는 $A$ 가 고전 논리에서 증명된다는 뜻이고, $\vdash_{\text{int}}A$ 는 직관주의 논리에서 증명된다는 뜻이다. 이중부정 번역이 두 체계를 연결한다. Glivenko 정리에 따르면 명제논리에서 다음이 성립한다.

$$
\vdash_{\text{cl}}A\quad\Longleftrightarrow\quad\vdash_{\text{int}}\neg\neg A
$$

곧 고전 논리의 정리는 직관주의 논리에서 이중부정을 씌운 꼴로 증명된다. 술어논리와 산술에서는 원자식에 이중부정을 씌우고 $A\lor B$ 를 $\neg(\neg A\land\neg B)$ 로, $\exists x\thinspace A$ 를 $\neg\forall x\thinspace\neg A$ 로 바꿔 쓰는 Gödel–Gentzen 번역이 고전 산술의 모든 정리를 직관주의 산술의 정리로 옮긴다.[^2] 번역된 정리는 증명되지만, $\lor$ 와 $\exists$ 가 부정으로 바뀌어 어느 경우인지, 무엇이 존재하는지를 알려 주지 않는다.

직관주의 논리는 고전 논리가 하나로 보는 $A$ 와 $\neg\neg A$ 를 구별한다.

## 존재성질과 선언성질

자유 변수가 없는 명제를 닫힌 명제라 한다. 직관주의 술어논리에서 닫힌 명제에 대해 다음이 성립한다. $\vdash$ 는 직관주의 논리에서 증명된다는 뜻이다.

- $\vdash A \lor B$ 이면 $\vdash A$ 이거나 $\vdash B$ 다.
- $\vdash \exists x.\thinspace P(x)$ 이면 어떤 구체적 $t$ 에 대해 $\vdash P(t)$ 다.

고전 논리에는 없는 성질이다. 고전 논리에서는 $\vdash_{\text{cl}} A \lor \neg A$ 이지만 $A$ 도 $\neg A$ 도 증명되지 않는 경우가 있다.

## 고전 정리의 존속 여부

| 식 | 직관주의 |
|---|---|
| $\neg(A \land B) \leftarrow \neg A \lor \neg B$ | 성립 |
| $\neg(A \land B) \to \neg A \lor \neg B$ | 실패 |
| $\neg(A \lor B) \leftrightarrow \neg A \land \neg B$ | 성립 |
| $(A \to B) \leftarrow \neg A \lor B$ | 성립 |
| $(A \to B) \to \neg A \lor B$ | 실패 |

실패하는 쪽은 모두 어느 경우인지 알려 주지 않는 결론을 요구한다. 실패를 확인하는 표준 도구가 Kripke 의미론이며, 상태 두세 개로 된 작은 모형으로 반례가 나온다. $(A\to B)\to\neg A\lor B$ 는 두 상태가 사슬로 이어진 모형에서 실패하고, $\neg(A\land B)\to\neg A\lor\neg B$ 는 뿌리 위에 갈라지는 두 상태를 둔 모형이 필요하다([De Morgan 법칙](de-morgan-laws.md) 문서에 있다).

## Brouwer 의 연속성 정리

연속성 원리와 둘째 행위를 받아들이면 닫힌 구간 $[0,1]$ 에서 정의된 모든 전함수가 연속이다.[^1]

고전적으로는 계단 함수가 반례로 보인다. 직관주의의 실수는 선택수열이므로 $x \lt 1/2$ 인지 $x \ge 1/2$ 인지를 유한한 정보로 판정할 수 없고, 그런 판정을 요구하는 함수는 전함수가 아니다. 정의역이 좁아져 반례가 사라진다.

직관주의는 고전적으로 거짓인 명제를 정리로 가지므로 고전 수학의 부분 체계가 아니다.

## 다른 입장과의 비교

직관주의는 [수학적 플라톤주의](mathematical-platonism.md), [논리주의](logicism.md), [형식주의](formalism-hilbert-program.md)와 함께 수학의 토대에 대한 네 입장으로 비교된다.

| 입장 | 수학적 대상 | 증명의 역할 |
|---|---|---|
| 플라톤주의 | 인식과 독립적으로 존재 | 이미 있는 사실의 발견 |
| 논리주의 | 논리적 개념으로 환원 | 논리에서의 도출 |
| 형식주의 | 규칙이 지배하는 기호 | 무모순성이 보장하는 조작 |
| 직관주의 | 정신의 구성 | 대상과 참을 만들어 내는 활동 |

# 활용

## 증명에서 프로그램 추출

존재 증명이 구성적이면 그로부터 알고리즘을 뽑아낼 수 있다. "모든 목록에는 정렬된 순열이 있다" 를 구성적으로 증명하면, 그 증명이 목록마다 순열을 만드는 방법을 담고 있으므로 정렬 프로그램 자체가 나온다. 증명 보조기는 이 대응을 써서 배중률을 쓰지 않은 증명에서 실행 가능한 프로그램을 뽑는다.

## 증명의 의존성 점검

구성적 관점은 어떤 정리의 증명이 배중률이나 [선택공리](axiom-of-choice.md)에 의존하는지를 묻는다. 해가 없다고 가정해 모순을 얻은 증명과 해를 만들고 조건을 확인한 증명 가운데 후자에서만 알고리즘이 나온다. [역수학](reverse-mathematics.md)(reverse mathematics)은 각 정리가 어떤 원리와 동치인지를 측정한다. [중간값 정리](intermediate-value-theorem.md)가 구성적으로 성립하지 않는다는 사실은 근을 찾는 알고리즘의 한계와 직결된다.

## 구성적 수학의 여러 갈래

선택수열과 연속성 원리는 받아들이지 않고 배중률만 쓰지 않는 구성적 해석학은 고전 수학과 직관주의 수학 양쪽의 부분 체계다. 구성을 [계산 가능성](computability.md)과 같은 것으로 보는 구성주의도 있다. 그래서 "구성적" 이라는 말은 여러 입장을 가리킨다.

## 논리의 계열

배중률 말고 다른 규칙을 빼도 다른 체계가 나온다. 선형논리(linear logic)는 가정을 몇 번 쓸 수 있는지까지 추적한다.

[^1]: Rosalie Iemhoff, *Intuitionism in the Philosophy of Mathematics*, Stanford Encyclopedia of Philosophy, https://plato.stanford.edu/entries/intuitionism/. §2.1 의 두 행위, §3.4 의 선택수열, §3.5 의 연속성 공리와 전함수의 연속성.

[^2]: Stanford Encyclopedia of Philosophy, *Intuitionistic Logic*, §4.1 Translating classical into intuitionistic logic. https://plato.stanford.edu/entries/logic-intuitionistic/

# 연관 문서

## 선수지식

- [증명](proofs.md)
- [수학기초론 개관](foundations-overview.md)

## 더 알아보기

- [직관주의 논리의 Kripke 의미론](kripke-semantics.md)
- [Curry–Howard 대응](curry-howard.md)
- [Kleene 실현성](kleene-realizability.md)

#logic #philosophy_of_math #foundations
