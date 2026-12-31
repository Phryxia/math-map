# 초곱

# 개요

**초곱(ultraproduct)** 은 집합 $I$ 로 번호를 매긴 같은 언어의 구조들을, $I$ 위의 초필터가 크다고 정한 자리의 집합에서 성립하는 것을 참으로 보는 규칙으로 한 구조로 묶는 구성이다. 소수 $p$ 마다 원소가 $p$ 개인 [체](fields.md) $\mathbb F_p$ 를 늘어놓고, 소수 전체 위의 주가 아닌 초필터를 잡는다. 초필터가 크다고 정한 자리의 집합에서 같은 두 원소열을 같은 원소로 보면 하나의 체가 나온다. "유한 개를 뺀 모든 자리" 로 묶으면 $(1,0,1,0,\dots)$ 처럼 무한히 많은 자리에서 $0$ 인 원소가 역원을 갖지 못해 체가 되지 않는다.

양의 정수 $n$ 을 고정하면, $1$ 을 $n$ 번 더한 값이 $0$ 인 자리는 $n$ 의 소인수인 유한 개의 $p$ 뿐이다. Łoś 정리는 초필터가 크다고 정한 자리의 집합에서 참인 문장이 묶은 구조에서도 참이고 그 역도 성립한다는 정리다. 이 정리로 묶은 체에서는 $1$ 을 몇 번 더해도 $0$ 이 되지 않으므로 표수(characteristic)가 $0$ 이다.

# 직관

자연수의 성질은 그대로 유지하면서 모든 표준 자연수보다 큰 원소가 하나 있는 구조를 만들려 한다. $\mathbb N$ 의 복사본을 무한히 많이 두고 곱 $\prod_{i \in \mathbb N} \mathbb N$ 을 만들면 원소는 자연수열이고, 수열 $(0, 1, 2, 3, \dots)$ 은 상수열 $(k, k, k, \dots)$ 보다 $i \gt k$ 인 자리에서 모두 크다. 문제는 순서인데, 곱에서 $f \lt g$ 를 모든 자리에서의 비교로 정하면 $(0,1,0,1,\dots)$ 과 $(1,0,1,0,\dots)$ 은 어느 쪽도 크지 않아 전순서가 깨진다. 자연수에서 참인 문장이 곱에서 거짓이 된다.

두 수열의 비교를 모든 자리에서 하지 않고, 앞의 수열이 작은 자리의 집합이 큰 집합인지로 판정한다. 짝수 자리의 집합과 홀수 자리의 집합 가운데 하나만 크다고 정해 놓으면 위의 두 수열의 비교가 정해진다. 큰 자리의 집합을 정하는 규칙은 세 조건을 지켜야 한다. 집합과 그 여집합 가운데 정확히 하나가 크다. 큰 집합 두 개의 교집합도 크다. 큰 집합을 포함하는 집합도 크다. 이 세 조건을 지키는 규칙이 초필터다. 유한 집합을 작다고 두는 초필터를 잡으면, $(0,1,2,\dots)$ 이 상수열 $(k,k,k,\dots)$ 보다 작거나 같은 자리는 $0,1,\dots,k$ 의 유한 개뿐이다. 그래서 $(0,1,2,\dots)$ 은 모든 상수열보다 크다.

# 정의

## 초필터

집합 $I$ 의 부분집합족 $U$ 가 **[필터](filters-and-nets.md)(filter)** 라는 것은 $I \in U$, $\varnothing \notin U$ 이고, 교집합에 닫혀 있으며 위로 닫혀 있다는 뜻이다. 교집합에 닫혀 있다는 것은 $A,B\in U$ 이면 $A\cap B\in U$ 라는 뜻이고, 위로 닫혀 있다는 것은 $A\in U$ 이고 $A\subseteq B\subseteq I$ 이면 $B\in U$ 라는 뜻이다. 모든 $A \subseteq I$ 에 대해 $A \in U$ 와 $I \setminus A \in U$ 가운데 정확히 하나가 성립하면 **초필터(ultrafilter)** 라 한다. $\mathbb N$ 에서 여집합이 유한한 집합 전체는 필터이지만 초필터가 아니다. 짝수 집합도 홀수 집합도 그 여집합이 무한해서 이 필터에 들지 않는다.

한 점을 포함하는 집합 전체는 초필터이고 이를 주 초필터(principal ultrafilter)라 한다. $3$ 을 포함하는 $\mathbb N$ 의 부분집합 전체가 그 예다. 여집합이 유한한 집합 전체는 Fréchet 필터(Fréchet filter)다. 이 필터를 포함하는 초필터는 모든 $a$ 에 대해 $I\setminus\lbrace a\rbrace$ 를 담으므로 $\lbrace a\rbrace$ 를 담지 못하고, 그래서 주가 아닌 초필터(non-principal ultrafilter)다. 거꾸로 주가 아닌 초필터는 유한 집합을 하나도 담지 않으므로 여집합이 유한한 집합을 모두 담는다. Fréchet 필터를 포함하는 초필터가 있다는 것은 초필터 보조정리(ultrafilter lemma, [필터와 그물](filters-and-nets.md))에서 나오고, 이 보조정리는 [선택공리](axiom-of-choice.md)로 증명한다.

## 초곱

같은 언어의 구조족 $\lbrace M_i\rbrace_{i \in I}$ 와 $I$ 위의 초필터 $U$ 를 잡는다. 곱집합 $\prod_{i \in I} M_i$ 에 다음 관계를 준다.

$$
f \sim_U g \thinspace\iff\thinspace \lbrace i \in I : f(i) = g(i)\rbrace \in U
$$

반사와 대칭은 정의에서 바로 나온다. 추이는 $f$ 와 $g$ 가 같은 자리의 집합과 $g$ 와 $h$ 가 같은 자리의 집합의 교집합이 $f$ 와 $h$ 가 같은 자리의 집합에 포함된다는 데서 나오고, 이때 교집합에 닫힘과 위로 닫힘을 쓴다. 이 [동치관계](equivalence-relations.md)의 몫을 **초곱** 이라 하고 $\prod_{i} M_i / U$ 로 쓴다. $f$ 의 동치류를 $\lbrack f\rbrack$ 로 쓴다. 모든 $M_i$ 가 같은 구조 $M$ 이면 **초거듭제곱(ultrapower)** 이라 하고 $M^I/U$ 로 쓴다.

관계기호와 함수기호는 자리별로 해석한다. $n$ 항 함수기호 $F$ 는 $F(\lbrack f_1\rbrack,\dots,\lbrack f_n\rbrack)=\lbrack g\rbrack$ 로 해석한다. 여기서 $g(i)$ 는 $M_i$ 에서 $F$ 를 $f_1(i),\dots,f_n(i)$ 에 적용한 값이다. 대표를 바꿔도 값이 같은 자리의 집합들의 교집합이 $U$ 에 들므로 해석은 대표에 따르지 않는다. $n$ 항 관계 $R$ 에 대해서는 다음으로 정의한다.

$$
R(\lbrack f_1\rbrack, \dots, \lbrack f_n\rbrack) \thinspace\iff\thinspace \lbrace i \in I : M_i \models R(f_1(i), \dots, f_n(i))\rbrace \in U
$$

직관 절의 구조는 $\mathbb N^{\mathbb N}/U$ 이고 $U$ 는 주가 아닌 초필터다. $U$ 는 주가 아닌 초필터이므로 여집합이 유한한 집합을 모두 담고, 따라서 $\lbrace i: k\lt i\rbrace$ 가 $U$ 에 든다. 그래서 $\lbrack(0,1,2,\dots)\rbrack\gt\lbrack(k,k,k,\dots)\rbrack$ 다. $\lbrack(0,1,0,1,\dots)\rbrack$ 과 $\lbrack(1,0,1,0,\dots)\rbrack$ 은 짝수 집합이 $U$ 에 들면 앞의 것이 작고, 홀수 집합이 $U$ 에 들면 뒤의 것이 작다. 주 초필터 $\lbrace A:3\in A\rbrace$ 로 만든 초거듭제곱에서는 수열이 번호 $3$ 인 자리(0번부터 세어 넷째 자리)의 값으로만 비교된다. $\lbrack f\rbrack$ 를 $f(3)$ 으로 보내는 사상이 $\mathbb N$ 과의 동형사상이다.

# 성질

## Łoś 정리

Łoś 정리(Łoś's theorem)[^1]는 다음과 같다. 자유변수가 $x_1,\dots,x_n$ 인 [1차 논리](first-order-logic.md)의 논리식 $\varphi(x_1,\dots,x_n)$ 과 원소 $\lbrack f_1\rbrack,\dots,\lbrack f_n\rbrack$ 에 대해 다음이 성립한다.

$$
\prod_i M_i / U \models \varphi(\lbrack f_1\rbrack,\dots,\lbrack f_n\rbrack) \thinspace\iff\thinspace \lbrace i \in I : M_i \models \varphi(f_1(i),\dots,f_n(i))\rbrace \in U
$$

논리식의 구조에 대한 귀납이다. $\varphi$ 가 $f_1(i),\dots,f_n(i)$ 에서 참인 자리 $i$ 의 집합을 $A_\varphi$ 라 하자. 원자식은 정의 그대로다. 논리곱 단계는 $A_{\varphi\wedge\psi}=A_\varphi\cap A_\psi$ 이므로 교집합에 닫힘과 위로 닫힘에서 나온다. 부정 단계에서 $A \in U$ 와 여집합이 $U$ 에 드는 것 가운데 정확히 하나만 성립한다는 초필터의 성질을 쓴다. 존재 한정 단계에서는 자리마다 증인(witness)을 하나씩 골라 수열을 만들어야 하므로 선택공리를 쓴다.

상수열에 Łoś 정리를 쓰면 $\varphi$ 가 참인 자리의 집합은 $I$ 이거나 $\varnothing$ 이다. 그래서 $M$ 을 $M^I/U$ 로 보내는 상수열 사상은 기본 매장(elementary embedding)이고, $M$ 과 그 초거듭제곱은 기본 동치(elementarily equivalent)다.

## 콤팩트성 정리

콤팩트성 정리(compactness theorem). 문장 집합 $T$ 의 모든 유한 부분집합이 모형을 가지면 $T$ 도 모형을 갖는다.

$T$ 의 유한 부분집합 전체를 $I$ 로 두고, 각 $i \in I$ 에 $i$ 의 모형 $M_i$ 를 잡는다. $\sigma\in T$ 마다 $A_\sigma=\lbrace i\in I:\sigma\in i\rbrace$ 로 둔다. $A_{\sigma_1}\cap\cdots\cap A_{\sigma_n}$ 은 $\lbrace\sigma_1,\dots,\sigma_n\rbrace$ 을 원소로 가지므로 비어 있지 않다. 이렇게 유한 개의 교집합이 비지 않는 성질을 유한 교집합 성질(finite intersection property)이라 한다. 초필터 보조정리로 모든 $A_\sigma$ 를 담는 초필터 $U$ 가 있다. $\sigma$ 가 참인 자리의 집합은 $A_\sigma$ 를 포함하므로 $U$ 에 들고, Łoś 정리로 $\prod_i M_i/U$ 가 $\sigma$ 를 만족한다.[^4]

이 증명은 완전성 정리(completeness theorem)를 거치지 않고 모형을 직접 만든다.

## Keisler–Shelah 정리

Keisler–Shelah 정리(Keisler–Shelah theorem).[^2] 두 구조가 기본 동치인 것과 동형인 초거듭제곱을 갖는 것은 동치다.

이 정리로 기본 동치라는 의미론적 조건을, 초거듭제곱이 동형이라는 대수적 조건으로 바꿔 말할 수 있다. Keisler 가 일반화 [연속체 가설](continuum-hypothesis.md) 아래 증명했고(H. J. Keisler, "Ultraproducts and elementary classes", Indag. Math. 23 (1961), 477–495), Shelah 는 가정 없이 같은 초필터 $U$ 로 $M^I/U\cong N^I/U$ 를 얻었다.[^2]

## Boolean 값 모형과의 관계

완비 [Boole 대수](boolean-algebras.md) $B$ 위의 [Boolean 값 모형](boolean-valued-models.md)을 $B$ 의 초필터로 나누면, 문장의 값이 참과 거짓 둘뿐인 보통의 구조가 나온다. 이를 Boolean 초거듭제곱(Boolean ultrapower)이라 한다. $B$ 를 멱집합 대수 $\mathcal P(I)$ 로 잡으면 보통의 초거듭제곱과 동형이다(F. Parente, arXiv:1810.04464, Remark 3.8). [강제법](forcing.md)의 완비 Boole 대수를 쓰고 생성적 초필터(generic ultrafilter)로 나누면 강제 확대(forcing extension)가 나온다.

# 활용

- 콤팩트성 정리의 모형을 증명 체계 없이 직접 만든다. 그래서 콤팩트성을 증명하는 데 완전성 정리가 필요 없다.
- [비표준 해석학](nonstandard-analysis.md)이 $\mathbb R$ 의 초거듭제곱을 쓴다. 주가 아닌 초필터에서 $\lbrack(1,1/2,1/3,\dots)\rbrack$ 은 모든 양의 실수 상수열보다 작은 양수, 곧 무한소(infinitesimal)다. 이 구조가 $\mathbb R$ 과 기본 동치이므로 1차 논리로 쓴 [실수](real-numbers.md)의 성질이 그대로 옮겨진다.[^3]
- [Ax–Grothendieck 정리](ax-grothendieck.md)가 초곱을 쓴다. 소수 $p$ 마다 $\mathbb F_p$ 의 대수적 폐포 $\overline{\mathbb F_p}$ 를 잡는다. 이 체는 [유한체](finite-fields.md)들의 합집합이므로 유한체에서 확인한 진술이 그대로 성립한다. 소수 전체 위의 주가 아닌 초필터로 $\overline{\mathbb F_p}$ 들을 초곱하면 표수 $0$ 인 대수적으로 닫힌 체(algebraically closed field)가 되고, Łoś 정리로 진술이 이 초곱에서 참이다. 표수 $0$ 인 대수적으로 닫힌 체의 이론 $\mathrm{ACF}\_0$ 은 완전하므로 진술이 [복소수체](complex-numbers.md)에서도 참이다.
- [모형론](model-theory.md)에서 포화 모형(saturated model)을 만든다. 언어가 가산이고 $U$ 가 $\mathbb N$ 위의 주가 아닌 초필터이면 초곱 $\prod_i M_i/U$ 는 $\aleph_1$-포화다. 곧 가산 개의 매개변수로 쓴 타입(type)이 모두 실현된다. 더 큰 기수의 포화성은 좋은 초필터(good ultrafilter)로 얻고, 좋은 초필터가 있다는 것은 Kunen 이 증명했다.[^4]

[^1]: J. Łoś, "Quelques remarques, théorèmes et problèmes sur les classes définissables d'algèbres", in *Mathematical Interpretation of Formal Systems*, Studies in Logic and the Foundations of Mathematics, North-Holland (1955), 98–113.

[^2]: S. Shelah, "Every two elementarily equivalent models have isomorphic ultrapowers", *Israel Journal of Mathematics* 10 (1971), 224–233, DOI 10.1007/BF02771574.

[^3]: 초거듭제곱으로 만든 초실수체는 E. Hewitt(1948, Trans. Amer. Math. Soc. 64, 45–99)가 처음 썼고, 초거듭제곱의 전이 원리는 Łoś 정리에서 나온다. Hyperreal number, Wikipedia, https://en.wikipedia.org/wiki/Hyperreals

[^4]: H. J. Keisler 의 초곱 개관, 정리 4.3, 5.6, 10.3, 10.5, https://people.math.wisc.edu/~hkeisler/ultraproducts-web-final.pdf

# 연관 문서

## 선수지식

- [모형론](model-theory.md)
- [필터와 그물](filters-and-nets.md)

## 더 알아보기

- [Feferman–Vaught 정리](feferman-vaught-theorem.md)
- [비표준 해석학](nonstandard-analysis.md)

#logic #set_theory #foundations
