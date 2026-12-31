# 선택공리의 약한 형태

# 개요

**선택공리의 약한 형태(weak forms of the axiom of choice)** 는 선택함수를 요구하는 범위를 줄인 공리다. 점 $x$ 가 [실수](real-numbers.md) 집합 $A$ 의 극한점(limit point)일 때 $A$ 의 수열로 $x$ 에 다가가려면, $n$ 마다 $x$ 와의 거리가 $1/n$ 미만인 $A$ 의 점을 하나씩 고른다. 고르는 일은 셀 수 있는 횟수이고, 모든 집합마다 원소를 고르는 선택함수(choice function)를 주는 [선택공리](axiom-of-choice.md) 전체는 쓰지 않는다. 이 약한 공리들은 정리마다 실제로 필요한 선택의 범위를 정해, 그 정리가 어느 공리에서 증명되는지를 가른다.

# 직관

개요의 극한점 $x$ 와 집합 $A$ 에서, $n$ 번째에 고를 점은 집합 $A_n=\lbrace a\in A:\vert a-x\vert\lt 1/n\rbrace$ 에 있다. $x$ 가 극한점이므로 $A_n$ 은 모두 비어 있지 않다. 어느 원소를 고를지 정하는 규칙이 없으면 $n$ 마다 하나씩 고르는 일을 셀 수 있는 횟수만큼 해야 한다. 고를 곳 $A_1,A_2,\dots$ 은 고르기 전에 이미 다 정해져 있다.

다른 경우가 있다. 집합 $X$ 위의 관계 $R$ 이 있고, $X$ 의 어느 원소 $x$ 에도 $xRy$ 인 $y$ 가 있다고 하자. 예를 들어 모든 마디에 자식이 하나 이상 있는 나무에서 $y$ 가 $x$ 의 자식일 때 $xRy$ 라고 둔다. 끝없이 내려가는 가지를 뽑으려면 $x_0$ 을 고르고, $x_0R x_1$ 인 $x_1$ 을 고르고, $x_1Rx_2$ 인 $x_2$ 를 고른다. 여기서는 $n$ 번째에 고를 곳이 $n-1$ 번째에 고른 것에 따라 정해지므로, 고를 곳들을 미리 하나의 가산 족으로 적어 둘 수 없다.

두 경우 모두 선택은 셀 수 있는 횟수이고, 모든 부분집합마다 원소를 고르는 선택함수는 쓰지 않는다. 미리 정해진 가산 족(countable family)에서 고르는 것을 보장하는 공리가 가산 선택이고, 앞 결과를 보고 다음을 고르는 것을 보장하는 공리가 종속 선택이다.

# 정의

선택공리(axiom of choice, AC)를 뺀 Zermelo–Fraenkel 집합론(Zermelo–Fraenkel set theory, ZF) 위에서 다음 세 공리를 정의한다.

**가산 선택(countable choice)** 은 공집합이 아닌 집합의 가산 족 $\lbrace A_n\rbrace\_{n\in\mathbb N}$ 에 대해 모든 $n$ 에서 $f(n)\in A_n$ 인 $f$ 가 있다는 공리이고, $\mathrm{AC}\_\omega$ 로 쓴다. 직관 절의 $A_n=\lbrace a\in A:\vert a-x\vert\lt 1/n\rbrace$ 에 이 공리를 쓰면 $f(n)\in A_n$ 이 $x$ 로 수렴한다.

**종속 선택(dependent choice, DC)** 은 공집합이 아닌 $X$ 와 관계 $R\subseteq X\times X$ 가 모든 $x$ 에 대해 $xRy$ 인 $y$ 를 가지면, 모든 $n$ 에서 $x_nRx_{n+1}$ 인 수열이 있다는 공리다. 직관 절의 나무에서 이 공리가 끝없이 내려가는 가지 $x_0Rx_1Rx_2\cdots$ 를 준다. 가산 족 $\lbrace A_n\rbrace$ 이 주어지면 $X$ 를 $s_i\in A_i$ 인 유한열 $(s_0,\dots,s_{n-1})$ 전체로, $t$ 가 $s$ 에 한 칸을 덧붙인 것일 때 $sRt$ 라고 두면 DC 가 주는 수열이 선택함수를 정하므로, DC 에서 $\mathrm{AC}\_\omega$ 가 나온다.

집합 $X$ 위의 필터(filter)는 [필터와 그물](filters-and-nets.md)에서 정의한다. 필터 가운데 극대인 것을 초필터(ultrafilter)라 한다. **초필터 보조정리(ultrafilter lemma, UL)** 는 집합 위의 모든 필터가 어떤 초필터에 포함된다는 공리다. $\mathbb N$ 에서 여집합이 유한인 집합 전체는 필터이고, UL 은 이 필터를 포함하는 초필터를 준다.

그 초필터는 어느 한 점 $m$ 을 포함하는 집합 전체 $\lbrace B:m\in B\rbrace$ 와 다르다. 이 한 점 초필터(principal ultrafilter)는 선택 없이 정의된다.

UL 과 동치인 공리가 [Boole 대수](boolean-algebras.md)의 모든 진 아이디얼(proper ideal)이 소 아이디얼(prime ideal)에 포함된다는 Boole 소 아이디얼 정리(Boolean prime ideal theorem, BPI)다[^2].

# 성질

## 함의 사슬

$$
\mathrm{AC}\Rightarrow\mathrm{DC}\Rightarrow\mathrm{AC}\_\omega,\qquad \mathrm{AC}\Rightarrow\mathrm{UL}
$$

AC 가 셋을 모두 함의하고, DC 가 $\mathrm{AC}\_\omega$ 를 함의한다. $\mathrm{AC}\_\omega$ 는 DC 를 함의하지 않는다[^1]. ZF 에서 UL 은 AC 를 함의하지 않는다. Halpern 과 Lévy 가 AC 가 거짓인 Cohen 의 대칭 모형에서 BPI 가 성립함을 보였다[^3].

DC 는 UL 을 함의하지 않는다. 아래의 Solovay 모형은 DC 를 만족하고 모든 실수 집합이 가측인데, BPI 는 비가측 집합을 주기 때문이다[^2][^4]. AC 는 UL 을 함의하므로 같은 모형에서 AC 도 거짓이고, 따라서 DC 는 AC 를 함의하지 않는다.

## 각 세기로 증명되는 정리

표의 칸은 그 공리로 증명된다는 뜻이고, 그 공리가 꼭 필요하다는 뜻은 아니다.

| 세기 | 정리 |
| --- | --- |
| $\mathrm{AC}\_\omega$ | 가산 개 영집합(null set)의 합집합이 영집합, 가산 집합들의 가산 합집합이 가산, 극한점으로 수렴하는 수열의 존재 |
| DC | [Baire 범주 정리](baire-category.md), 모든 마디에 자식이 있는 나무의 무한 가지 |
| UL | Hausdorff 공간(Hausdorff space)의 [Tychonoff 정리](tychonoff-theorem.md), [Hahn–Banach 정리](hahn-banach-theorem.md), 비가측 집합의 존재, [Banach–Tarski 분해](banach-tarski.md) |
| AC | Zorn 보조정리(Zorn's lemma), 모든 [벡터 공간](vector-spaces.md)의 기저(basis), [Vitali 집합](vitali-set.md) |

Baire 범주 정리의 증명은 앞 단계의 공 안에서 다음 공을 고르므로 DC 를 쓴다. UL 로 Hahn–Banach 정리를 증명할 수 있고[^2], Hahn–Banach 정리는 Banach–Tarski 분해를 함의한다[^5]. BPI 는 비가측 집합의 존재를 함의하고, 비가측 집합의 존재는 AC 보다 엄격히 약하다[^2].

## Solovay 모형

도달 불가능 기수(inaccessible cardinal)가 있는 ZFC 모형에서 출발하면, 모든 실수 집합이 Lebesgue 가측인 ZF+DC 의 모형을 만들 수 있다. 이것을 Solovay 모형(Solovay model)이라 한다[^4]. 그 모형은 DC 를 만족하므로 수열을 고르는 해석학의 논법을 그대로 쓸 수 있고, 그 안에서는 Vitali 집합이 존재하지 않는다. Shelah 는 이 구성에 도달 불가능 기수가 필요함을 보였다[^4].

# 활용

- 측도론의 기본 사실. [측도](measure.md)의 가산 가법성에서 따라오는 계산 가운데 영집합의 가산 합집합을 다루는 것은 $\mathrm{AC}\_\omega$ 로 충분하다. Vitali 집합의 구성은 Solovay 모형에서 할 수 없으므로 DC 만으로는 되지 않는다.
- 함수해석의 쌍대성. [Banach 공간](banach-spaces.md)의 Hahn–Banach 정리로 세우는 쌍대공간의 비자명성은 UL 에서 증명된다.
- 곱공간의 콤팩트성. Tychonoff 정리의 일반 판은 AC 와 동치이고, [분리공리](separation-axioms.md)의 하나인 Hausdorff 조건으로 제한한 콤팩트 Hausdorff 공간의 곱 정리는 BPI 와 동치다[^2].

[^1]: T. J. Jech, *The Axiom of Choice* (1973), 8장, 130–131쪽. 가산 선택이 종속 선택을 함의하지 않음.
[^2]: Wikipedia, "Boolean prime ideal theorem", https://en.wikipedia.org/wiki/Boolean_prime_ideal_theorem
[^3]: J. D. Halpern, A. Lévy, "The Boolean prime ideal theorem does not imply the axiom of choice", *Axiomatic Set Theory*, Proc. Sympos. Pure Math. 13 Part I, AMS (1971), 83–134.
[^4]: Wikipedia, "Solovay model", https://en.wikipedia.org/wiki/Solovay_model
[^5]: J. Pawlikowski, "The Hahn-Banach theorem implies the Banach-Tarski paradox", *Fundamenta Mathematicae* 138(1) (1991), 21–22, https://eudml.org/doc/211871

# 연관 문서

## 선수지식

- [선택공리](axiom-of-choice.md)

## 더 알아보기

아직 연결한 문서가 없다.

#set_theory #foundations #measure_theory
