# Brauer 대수

# 개요

**Brauer 대수(Brauer algebra)** $B_k(\delta)$ 는 $2k$ 개 점의 완전 짝짓기 도형을 기저로 갖는 대수이며, 직교군과 심플렉틱군의 텐서 표현에서 중심화대수가 된다[^1]. 점 $2k$ 개를 위아래 두 줄로 놓고 둘씩 끈으로 잇는 그림 두 장을 위아래로 쌓으면 새 그림이 하나 생기고, 그 사이에 닫힌 고리가 남으면 고리 하나마다 수 $\delta$ 를 곱한다. Brauer 대수는 이 그림들을 기저로, 쌓기를 곱셈으로 삼아, 직교군의 작용과 교환하는 $V^{\otimes k}$ 위의 [선형사상](linear-maps.md)을 모두 적는다.

# 직관

[Schur–Weyl 쌍대성](schur-weyl-duality.md)에 따라 $V=\mathbb C^n$ 에서 $V\otimes V\to V\otimes V$ 인 $\mathrm{GL}(V)$ 불변 사상은 항등과 두 인자를 맞바꾸는 것 둘이 펼친다. $\mathrm O(n)$ 으로 줄이면 이 군이 불변 [이차형식](quadratic-forms.md) $\langle\thinspace\cdot\thinspace,\thinspace\cdot\thinspace\rangle$ 을 보존하므로 다음 사상 하나가 더 불변이 된다.

$$
v\otimes w\thinspace\mapsto\thinspace\langle v,w\rangle\sum e_i\otimes e_i
$$

합은 $i=1,\dots,n$ 에 걸친다. 이 사상은 두 인자를 내적으로 지워 스칼라를 만들고 그 스칼라로 두 인자를 다시 만든다. 인자를 섞은 것이 아니라서 치환으로는 얻을 수 없고, 불변 사상이 $2$ 개에서 $3$ 개로 늘어난다. 위에 점 $k$ 개와 아래에 점 $k$ 개를 놓고 $2k$ 개를 완전히 짝지은 도형이 이 세 가지를 모두 적는다. 위아래를 잇는 선은 인자를 옮기는 것, 위끼리 잇는 선은 지우는 것, 아래끼리 잇는 선은 만드는 것이고 도형은 $(2k-1)!!$ 개다.

| 작용 | 중심화대수 | 차원 | 도형 |
| --- | --- | --- | --- |
| $\mathrm{GL}(V)$ | $\mathbb C\lbrack S_k\rbrack$ | $k!$ | 위아래를 잇는 선만 |
| $\mathrm O(V)$, 이차형식을 보존 | $B_k(n)$ | $(2k-1)!!$ | 계약과 여계약 선도 허용 |

# 정의

## Brauer 대수

$\delta\in\mathbb C$ 에 대해 $B_k(\delta)$ 는 $\lbrace 1,\dots,k\rbrace\sqcup\lbrace 1',\dots,k'\rbrace$ 의 완전 짝짓기들을 기저로 갖는 $\mathbb C$ 대수다. 두 도형 $d_1,d_2$ 의 곱은 $d_1$ 아래에 $d_2$ 를 이어 얻은 도형 $d$ 와 생긴 닫힌 고리 수 $c$ 로 다음 식처럼 정한다.

$$
d_1\cdot d_2=\delta^{\thinspace c}\thinspace d
$$

$k=2$ 이면 도형은 셋이다. 위아래를 곧게 잇는 항등 $1$, 엇갈려 잇는 맞바꿈 $s$, 위의 두 점끼리와 아래의 두 점끼리 잇는 $e$ 다. $e$ 아래에 $e$ 를 이으면 가운데에 닫힌 고리가 하나 생기므로 $e\cdot e=\delta\thinspace e$ 이고, $s\cdot s=1$, $s\cdot e=e\cdot s=e$ 다.

## 텐서 표현

$V=\mathbb C^n$ 에 표준 이차형식을 주고, 도형마다 $V^{\otimes k}$ 위의 사상을 대응시킨 것을 $B_k(n)\to\mathrm{End}(V^{\otimes k})$ 라 한다. 위아래를 잇는 선은 텐서 인자를 옮기고, 위끼리 잇는 선과 아래끼리 잇는 선은 각각 계약(contraction)과 여계약(coevaluation)으로 간다. 두 사상은 다음 식으로 정한다.

$$
\begin{gathered}
v\otimes w\thinspace\mapsto\thinspace\langle v,w\rangle\cr
1\thinspace\mapsto\thinspace\sum e_i\otimes e_i
\end{gathered}
$$

윗줄이 계약, 아랫줄이 여계약이고, 합은 $i=1,\dots,n$ 에 걸친다. $k=2$ 에서 $e$ 는 직관 절의 사상으로 간다. 이 사상을 두 번 합성하면 $\langle e_i,e_i\rangle$ 들의 합 $n$ 이 곱해지므로, $e^2=\delta e$ 가 $\delta=n$ 에서 맞는다.

# 성질

## 차원과 대칭군

$B_k(\delta)$ 의 차원은 완전 짝짓기의 수 $(2k-1)!!$ 이다. 위아래를 잇는 선만 쓴 도형은 치환이고 그 곱에서 고리가 생기지 않으므로, $B_k(\delta)$ 는 $\mathbb C\lbrack S_k\rbrack$ 를 부분대수로 포함한다.

## 쌍대성

Brauer 는 다음 두 등식을 보였다.

$$
\begin{gathered}
\mathop{\mathrm{End}}\nolimits_{\mathrm O(n)}\bigl(V^{\otimes k}\bigr)=B_k(n)\cr
\mathop{\mathrm{End}}\nolimits_{\mathrm{Sp}(2m)}\bigl(V^{\otimes k}\bigr)=B_k(-2m)
\end{gathered}
$$

정확히는 텐서 표현의 상이 $\mathop{\mathrm{End}}\nolimits_{\mathrm O(n)}(V^{\otimes k})$ 다. 심플렉틱 쪽은 교대형식으로 같은 사상을 만들고 $\delta=-2m$ 이다. $k\le n$ 이면 사상이 단사이고 $k\gt n$ 이면 핵이 생긴다.

이 등식은 제 1 기본정리(first fundamental theorem)에서 나온다. $\mathop{\mathrm{End}}\nolimits_{\mathrm O(n)}(V^{\otimes k})$ 는 계약과 치환으로 생성된다. 고전 불변론에서는 $\mathrm O(n)$ 의 벡터 불변량이 내적 $\langle v_i,v_j\rangle$ 들의 다항식이라는 진술이며, 도형으로는 모든 도형이 기저라는 진술이다.

## 반단순성의 조건

$\delta$ 가 정수가 아니거나 충분히 크면 $B_k(\delta)$ 는 반단순이고, 기약 표현이 $0\le r\le k/2$ 인 분할 $\lambda\vdash k-2r$ 로 매개된다. $r$ 이 계약선의 쌍 개수다.

$\delta=n$ 이 작은 정수이고 $k$ 가 크면 반단순성이 깨진다. 이 경우 $\mathrm O(n)$ [텐서곱](tensor-products.md)에 나타나는 기약 성분의 중복도가 비반단순 대수의 분해 [행렬](matrices.md)로 기술된다. Brauer 대수가 [세포대수](cellular-algebras.md)이므로 세포 구조가 항상 있고 기약 가군은 세포 가군의 머리로 얻어진다.

## Temperley–Lieb 대수

도형에서 선이 교차하지 않는 것만 남기면 그 도형들이 곱에 닫혀 [Temperley–Lieb 대수](temperley-lieb-algebras.md) $TL_k(\delta)$ 가 된다. $B_k(\delta)$ 의 부분대수이고 차원이 [Catalan 수](catalan-numbers.md) $C_k$ 다. $\mathrm{SL}(2)$ 의 텐서 [범주](category.md)와 [매듭 불변량](knot-invariants.md)에 쓰이는 대수가 여기서 갈라진다.

## 도형 대수의 가족

| 대수 | 쌍대 군 | 차원 |
| --- | --- | --- |
| $\mathbb C\lbrack S_k\rbrack$ | $\mathrm{GL}(n)$ | $k!$ |
| $B_k(\delta)$ | $\mathrm O(n)$ 과 $\mathrm{Sp}(2m)$ | $(2k-1)!!$ |
| 벽 있는 Brauer | $\mathrm{GL}(n)$ (혼합 텐서) | 조합적 |
| 분할 대수 | $S_n$ | [Bell 수](bell-numbers.md) $B_{2k}$ |

군을 줄이면 중심화대수가 커지고, 커진 만큼이 도형으로 기술된다.

# 활용

## 불변론의 계산

$\mathrm O(n)$ 불변 텐서를 적을 때 도형 기저가 답의 목록이다. 물리의 지표 계산이나 기계학습의 동변 신경망 설계에서 허용되는 선형 사상을 전부 나열하는 문제의 답이 Brauer 도형이고, 차원 공식 $(2k-1)!!$ 이 매개변수 개수를 준다.

## 분할 대수와 대칭군

$S_n$ 이 $(\mathbb C^n)^{\otimes k}$ 에 작용할 때의 중심화대수가 분할 대수 $P_k(n)$ 이다. 순열에 동변인 선형층의 기저가 분할 도형이라서, 그래프 신경망의 표현력을 논할 때 등장한다.

## 범주 확장

Brauer 도형들을 한 대수가 아니라 범주의 사상으로 보면 $k$ 를 고정하지 않아도 된다. 대상이 자연수, 사상이 도형인 이 범주가 Deligne 의 $\mathrm{Rep}(\mathrm O_\delta)$ 구성의 재료다. $\delta$ 를 [복소수](complex-numbers.md)로 두면 정수가 아닌 차원의 직교군 표현 범주가 정의되고, $\delta$ 가 정수일 때 실제 $\mathrm O(n)$ 의 범주로 특수화된다.

[^1]: 원논문은 R. Brauer, *On algebras which are connected with the semisimple continuous groups*, Ann. of Math. **38** (1937), 857–872. 세포대수 구조와 표현론은 J. Graham, G. Lehrer, *Cellular algebras*, Invent. Math. **123** (1996), 그리고 H. Wenzl, *On the structure of Brauer's centralizer algebras*, Ann. of Math. **128** (1988). 도형 대수 전반은 T. Halverson, A. Ram, *Partition algebras*, European J. Combin. **26** (2005). Deligne 의 범주는 P. Deligne, *La catégorie des représentations du groupe symétrique* Sₜ (2007).

# 연관 문서

## 선수지식

- [Schur–Weyl 쌍대성](schur-weyl-duality.md)
- [세포대수](cellular-algebras.md)

## 더 알아보기

- [Temperley–Lieb 대수](temperley-lieb-algebras.md)
- [분할 대수](partition-algebras.md)

#algebra #group_theory #combinatorics
