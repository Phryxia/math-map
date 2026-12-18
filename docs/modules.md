# 가군

# 개요

**가군(module)** 은 [벡터 공간](vector-spaces.md)의 스칼라를 정수처럼 나눌 수 없는 수로 바꾼 구조다. 정수를 곱할 수 있는 $\mathbb Z/6$ 에서는 $3\cdot 2=0$ 이어서, 원소 $2$ 에 $0$ 이 아닌 스칼라 $3$ 을 곱하면 $0$ 이 되고 벡터 공간처럼 기저를 잡을 수 없다. 가군은 이런 대상에 벡터 공간의 공리를 그대로 두고, 아벨군, 아이디얼, [군의 표현](group-representations.md)을 같은 정리로 분류한다.

# 직관

$\mathbb{Z}$ 를 스칼라로 쓰면 아벨군이 가군이다. $\mathbb{Z}/2\mathbb{Z}$ 는 원소 $1$ 하나로 생성되지만 $2 \cdot 1 = 0$ 이라 그 하나가 일차독립이 아니고, 어떤 부분집합도 기저가 되지 않는다. $2\mathbb{Z} \subset \mathbb{Z}$ 는 부분가군인데 $\mathbb{Z} = 2\mathbb{Z} \oplus M$ 을 만족하는 $M$ 은 없다. $M$ 에 $0$ 이 아닌 $m$ 이 있으면 $2m$ 이 $2\mathbb{Z}$ 와 $M$ 에 동시에 들어 교집합이 자명하지 않기 때문이다.

두 경우 모두 $0$ 이 아닌 스칼라로 나눌 수 없다는 데서 온다. 체에서는 $2$ 로 나눌 수 있어서 $2 \cdot 1 = 0$ 이 $1 = 0$ 을 주고, 생성집합을 일차독립인 것으로 줄이는 조작도 나눗셈을 쓴다. 나눗셈을 빼면 불변량이 차원 하나에서 계수와 torsion 구조로 늘어난다.

# 정의

## 좌가군

[환](rings.md) $R$ 이 단위원 $1$ 을 가진다고 하자. 아벨군 $(M,+)$ 과 다음 사상이 주어졌다고 하자.

$$
\begin{gathered}
R \times M \to M\cr
(r, m) \mapsto rm
\end{gathered}
$$

이 사상이 다음 네 조건을 만족하면 $M$ 을 **좌 $R$ 가군(left R-module)** 이라 한다.

$$
\begin{gathered}
r(m + n) = rm + rn\cr
(r + s)m = rm + sm\cr
(rs)m = r(sm)\cr
1 \cdot m = m
\end{gathered}
$$

**우가군(right module)** 은 스칼라를 오른쪽에서 곱하고 $(rs)$ 의 순서가 $m(rs)=(mr)s$ 가 되도록 한 구조다. $R$ 이 가환이면 좌우 구별은 형식적이다. 아래에서 환은 별말이 없으면 가환이고 가군은 좌가군이다.

## 기본 예

- 임의의 아벨군 $A$ 는 한 가지 방법으로만 $\mathbb{Z}$ 가군이 된다. $n \cdot a$ 를 $a$ 의 $n$ 번 덧셈으로 정의하는 것 외에 선택지가 없기 때문이다. $\mathbb Z/6\mathbb Z$ 에서 $4\cdot\bar5=\bar{20}=\bar2$ 다.
- [체](fields.md) $k$ 위의 $k$ 가군은 $k$ 벡터 공간이다.
- 환 $R$ 자신. 곱셈을 스칼라 곱으로 쓰면 부분가군이 정확히 [아이디얼](ideals-quotient-rings.md)이고, 몫 $R/I$ 도 $R$ 가군이다.
- [다항식환](polynomial-rings.md) $k[x]$ 위의 가군은 "벡터 공간 $V$ 와 선형변환 $T$ 의 쌍" 과 같다. $x$ 의 작용을 $T$ 로 정하면 된다.
- [군](groups.md) $G$ 의 [군환](group-rings.md) $k[G]$ 위의 가군은 $G$ 의 $k$ 위 선형표현이다.

## 부분가군, 몫, 준동형

부분집합 $N \subseteq M$ 이 덧셈에 대해 부분군이고 $rN \subseteq N$ 이면 **부분가군(submodule)** 이다. 이때 몫 아벨군 $M/N$ 에 $r(m + N) = rm + N$ 로 스칼라 곱을 주면 **몫가군(quotient module)** 이 된다. 직관 절의 $2\mathbb Z$ 는 $\mathbb Z$ 의 부분가군이고 몫가군은 $\mathbb Z/2\mathbb Z$ 다.

$M \neq 0$ 이고 부분가군이 $0$ 과 $M$ 뿐이면 $M$ 을 **단순가군(simple module)** 이라 한다. 표현론에서는 같은 조건을 **기약(irreducible)** 이라 부르고 단순가군을 기약가군이라 쓴다. 소수 $p$ 에 대해 $\mathbb Z/p\mathbb Z$ 는 부분군이 $0$ 과 자신뿐이라 단순 $\mathbb Z$ 가군이고, $\mathbb Z$ 는 부분가군 $2\mathbb Z$ 를 가져 단순가군이 아니다.

사상 $f:M\to N$ 이 $f(m+m')=f(m)+f(m')$, $f(rm)=rf(m)$ 을 만족하면 **$R$ 준동형(R-homomorphism)** 이라 하고, 그 전체를 $\mathop{\mathrm{Hom}}\nolimits_R(M,N)$ 으로 쓴다. 체 위에서는 $R$ 준동형이 [선형사상](linear-maps.md)이다. $m\mapsto 2m$ 은 $\mathbb Z\to\mathbb Z$ 준동형이고 상이 $2\mathbb Z$ 다.

## 생성, 자유가군, 계수

부분집합 $S \subseteq M$ 이 생성하는 부분가군은 $S$ 의 원소 $s_1,\dots,s_k$ 로 만든 일차결합 $r_1s_1+\cdots+r_ks_k$ 전체다. 어떤 유한집합이 $M$ 을 생성하면 $M$ 을 **유한생성(finitely generated)** 이라 한다.

$S$ 가 생성집합이면서 일차독립이면, 곧 $r_1s_1+\cdots+r_ks_k=0$ 에서 언제나 모든 $r_i$ 가 $0$ 이면 $S$ 는 **기저(basis)** 이고 $M$ 은 **자유가군(free module)** 이다. 자유가군 $M$ 의 기저의 원소 개수를 **계수(rank)** 라 한다. $\mathbb Z^2$ 는 기저 $(1,0),(0,1)$ 을 가져 계수 $2$ 인 자유가군이고, 직관 절의 $\mathbb Z/2\mathbb Z$ 는 기저가 없어 자유가군이 아니다.

## 소멸자와 torsion

원소 $m \in M$ 의 **소멸자(annihilator)** 는 다음 집합이다.

$$
\mathrm{Ann}(m) = \lbrace r \in R : rm = 0 \rbrace
$$

$R$ 이 정역일 때 $\mathrm{Ann}(m) \ne 0$ 인 원소를 **torsion 원소(torsion element)** 라 하고, 그 전체를 $T(M)$ 으로 쓴다. $T(M) = 0$ 이면 **torsion-free**, $T(M) = M$ 이면 **torsion 가군(torsion module)** 이다.

$\mathbb Z/6\mathbb Z$ 에서 $\mathrm{Ann}(\bar2)=3\mathbb Z$ 이고 $\mathbb Z/6\mathbb Z$ 는 torsion 가군이다. $\mathbb Z\oplus\mathbb Z/2\mathbb Z$ 에서는 $T=0\oplus\mathbb Z/2\mathbb Z$ 이고, $\mathbb Z$ 는 torsion-free 다.

# 성질

## 자기준동형환으로 가는 준동형

$M$ 이 $R$ 가군이라는 것은 다음 환 준동형 $\rho$ 가 주어진 것과 같다.

$$
\rho : R \to \mathop{\mathrm{End}}\nolimits_{\mathbb{Z}}(M)
$$

$\rho(r)$ 를 $m\mapsto rm$ 으로 두면 정의의 네 조건이 $\rho$ 가 환 준동형이라는 조건과 같다. [군 작용](group-actions.md)을 [대칭군](symmetric-groups.md)으로 가는 준동형으로 쓰는 것과 같은 꼴이다.

## 준동형의 모임과 동형정리

$R$ 이 가환이면 $\mathop{\mathrm{Hom}}\nolimits_R(M,N)$ 이 $(rf)(m)=rf(m)$ 으로 다시 $R$ 가군이다. 군이나 환에서와 같은 동형정리가 성립한다. $f:M\to N$ 이 준동형이면 다음 동형이 성립한다.

$$
M / \ker f \thinspace\cong\thinspace \mathrm{im}\thinspace f
$$

부분가군 $A, B \subseteq M$ 과 $N \subseteq L \subseteq M$ 에 대해서는 다음 두 동형이 성립한다.

$$
\begin{gathered}
(A + B)/B \cong A/(A \cap B)\cr
(M/N)\big/(L/N) \cong M/L
\end{gathered}
$$

증명은 아벨군 경우의 증명에 스칼라 곱이 대표원에 무관함을 확인하는 단계를 더하면 된다. $m\mapsto 2m$ 에 첫째 동형을 쓰면 $\mathbb Z\cong 2\mathbb Z$ 다.

## 자유가군의 보편성질과 계수

기저 $S$ 를 갖는 자유가군은 다음 직합과 동형이다.

$$
M \cong R^{(S)} = \bigoplus_{s \in S} R
$$

이 직합은 보편성질로 정해진다. 집합 사상 $S\to N$ 은 $R$ 준동형 $R^{(S)}\to N$ 으로 유일하게 확장된다. 이 보편성질을 함자 언어로 적으면 자유가군 [함자](functors.md)가 망각 함자의 왼쪽 [수반](adjunctions.md)이다.

가환환 위에서는 자유가군의 계수가 잘 정의된다. $R^m \cong R^n$ 이면 극대 아이디얼 $\mathfrak{m}$ 하나를 잡아 $R/\mathfrak{m}$ 과 텐서곱을 취한다. 그러면 체 위 벡터 공간의 차원 비교가 되어 $m = n$ 이다.

## 소멸자와 torsion 부분가군

$\mathrm{Ann}(m)$ 은 $R$ 의 아이디얼이다. $R$ 이 정역이면 $T(M)$ 은 부분가군이다. $rm=0$, $sn=0$ 이고 $r,s\neq0$ 이면 $rs\neq0$ 이 $m+n$ 을 소멸시킨다. 벡터 공간에서는 $0$ 이 아닌 스칼라가 가역이라 항상 $T(M) = 0$ 이다.

## 벡터 공간과 다른 점

| 성질 | 체 위 벡터 공간 | 일반 환 위 가군 |
| --- | --- | --- |
| 기저 | 항상 존재 | 대체로 없음 ($\mathbb Z/2\mathbb Z$ 는 $\mathbb Z$ 위에서 비자유) |
| 부분구조 | 항상 직합 인자 | 아님 ($2\mathbb{Z} \subset \mathbb{Z}$) |
| 생성집합 | 기저로 축소 가능 | 축소 불가능할 수 있음 |
| 유한생성 부분구조 | 항상 유한생성 | 비[Noether 환](noetherian-rings.md)에서는 실패 |
| 불변량 | 차원 하나 | 계수 + torsion 구조 |

$\mathbb Z$ 위에서 $\mathbb Q$ 는 어떤 유한집합으로도 생성되지 않으면서 torsion-free 다.

## 짧은 정확열과 분해

다음 열이 정확하다는 것은 $f$ 가 단사, $g$ 가 전사, $\mathrm{im}\thinspace f = \ker g$ 라는 뜻이다.

$$
0 \to A \xrightarrow{f} B \xrightarrow{g} C \to 0
$$

체 위에서는 이런 열이 항상 분해되어 $B \cong A \oplus C$ 이지만, 일반 환에서는 그렇지 않다. 예를 들어 다음 열은 분해되지 않는다.

$$
0 \to \mathbb{Z}/2\mathbb{Z} \to \mathbb{Z}/4\mathbb{Z} \to \mathbb{Z}/2\mathbb{Z} \to 0
$$

$\mathbb{Z}/4\mathbb{Z}$ 는 $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}$ 와 동형이 아니기 때문이다. $C$ 의 위치에 놓으면 열이 항상 분해되는 가군을 사영(projective) 가군이라 하고, [사영가군](projective-modules.md)의 분해로 [유도 함자](derived-functors.md)를 정의한다.

## PID 위 유한생성 가군 구조 정리

$R$ 이 주 아이디얼 정역(principal ideal domain, PID)이면 유한생성 가군이 순환가군의 직합으로 분해된다.

구조 정리에 따르면, $R$ 이 PID 이고 $M$ 이 유한생성 $R$ 가군일 때 유일하게 정해지는 계수 $n \ge 0$ 과 비단원 원소 $d_1 \mid d_2 \mid \cdots \mid d_k$ 가 있어 다음 동형이 성립한다[^1].

$$
M \thinspace\cong\thinspace R^{n} \oplus R/(d_1) \oplus R/(d_2) \oplus \cdots \oplus R/(d_k)
$$

$d_i$ 를 불변인자라 한다. 각 $R/(d_i)$ 를 소원소 거듭제곱으로 쪼개면 다음 초등인자 꼴도 얻는다.

$$
M \thinspace\cong\thinspace R^{n} \oplus \bigoplus_{j} R/(p_j^{e_j})
$$

두 분해의 데이터는 서로를 결정하고, $M$ 의 동형류를 완전히 결정한다.

증명은 $M$ 이 원소 $q$ 개로 생성될 때 전사 $R^q \to M$ 을 잡는 데서 시작한다. 그 핵 $K$ 는 PID 위 자유가군의 부분가군이므로 다시 자유이며 계수가 $q$ 이하다. $K \subseteq R^q$ 의 포함을 [행렬](matrices.md)로 적고 행과 열의 기본변형을 가하면, PID 에서 하는 gcd 계산([유클리드 알고리즘](euclidean-algorithm.md)이 있으면 그 알고리즘)이 대각행렬 $\mathrm{diag}(d_1, \ldots, d_k)$ 를 만든다. 이 대각행렬이 [Smith 표준형](smith-normal-form.md)이고, 몫을 취하면 위 분해가 나온다. 유일성은 $M/pM$ 의 차원과 $p^i M$ 의 크기 같은 불변량을 비교해 얻는다.

## 두 따름정리

- $R=\mathbb Z$ 로 두면 유한생성 아벨군의 분류가 된다. 모든 유한생성 아벨군은 $\mathbb Z^n$ 과 순환군들의 직합이다.
- $R=k[x]$ 로 두고 $M$ 을 선형변환 $T$ 를 가진 유한차원 벡터 공간으로 보면, $k$ 가 대수적으로 닫혀 있을 때 초등인자 $(x-\lambda)^e$ 가 곧 크기 $e$ 인 $T$ 의 Jordan 블록이다. [고윳값](eigenvalues.md)의 이론과 [유리 표준형](rational-canonical-form.md), [Jordan 표준형](jordan-canonical-form.md)이 이 정리의 특수한 경우다.

## Noether 조건

부분가군의 증가열이 항상 멈추는 가군을 Noether 가군이라 한다. $R$ 이 Noether 환이면 유한생성 $R$ 가군은 Noether 이고, 따라서 부분가군도 유한생성이다. 이 조건은 위 구조 정리처럼 "유한한 데이터로 기술한다" 는 모든 논증의 배경 가정이다.

# 활용

## 유한생성 아벨군 계산

구조 정리를 계산할 때는 정수 행렬의 Smith 표준형을 쓴다. 아벨군이 생성원과 관계로 주어지면, 관계의 계수를 행으로 적은 정수 행렬의 Smith 표준형 대각성분이 불변인자다. 자유 부분의 계수는 생성원 수에서 $0$ 이 아닌 불변인자 수를 뺀 값이고, 단원인 불변인자는 직합 성분을 만들지 않는다.

생성원 $x,y$ 와 관계 $2x+4y=0$, $6x+8y=0$ 으로 주어진 군은 관계행렬의 성분 최대공약수가 $2$ 이고 행렬식의 절댓값이 $8$ 이다. 그래서 Smith 표준형이 $\mathrm{diag}(2,4)$ 이고 군은 $\mathbb Z/2\oplus\mathbb Z/4$ 다.

## 아이디얼과 환론

아이디얼을 부분가군으로 보면 환론의 기본 구성이 모두 가군 연산이 된다. 아이디얼의 합과 곱, 몫환 $R/I$, 그리고 [소 아이디얼](prime-ideals.md)의 성질도 가군의 언어로 옮겨진다. 예를 들어 $I$ 가 극대 아이디얼일 필요충분조건은 $R/I$ 가 단순 가군이라는 것이다. 분모를 허용해 새 환을 만드는 [국소화](localization-rings.md)도 가군에 그대로 적용되어, 국소적 성질을 보고 전역 성질을 판정하는 표준 기법을 만든다.

## 선형대수의 일반화

[텐서곱](tensor-products.md)은 두 가군에서 쌍선형 사상을 선형화하는 구성이고, 그 결과 다음 수반이 생긴다.

$$
\mathop{\mathrm{Hom}}\nolimits_R(M \otimes N, P) \cong \mathop{\mathrm{Hom}}\nolimits_R(M, \mathop{\mathrm{Hom}}\nolimits_R(N, P))
$$

스칼라 확장 $S \otimes_R M$ 은 계수환을 바꿔 가면서 같은 대상을 다르게 보는 장치로, [실수](real-numbers.md) 표현을 [복소수](complex-numbers.md)로 확장하거나 정수 [격자](lattices.md)를 유리수 공간에 넣는 조작이 모두 여기에 해당한다.

## 표현론과 그 너머

군환 $k[G]$ 위의 가군은 군의 표현의 대상이다. Maschke 정리에 따르면, $\mathrm{char}\thinspace k$ 가 $\lvert G\rvert$ 를 나누지 않을 때 이 환 위의 모든 가군이 단순가군의 직합이 된다. 이 정리는 "가군 [범주](category.md)가 벡터 공간 범주처럼 행동하는 조건" 을 묻는 일반적 질문의 한 사례다[^2].

대수기하에서는 환 위의 가군이 공간 위의 [벡터다발](vector-bundles.md) 비슷한 대상으로 해석되고, 호몰로지 대수에서는 가군의 정확열이 불변량을 계산하는 도구가 된다. [단체 호몰로지](homology.md)의 사슬군은 처음부터 $\mathbb Z$ 가군이며, 구조 정리 덕분에 호몰로지군이 자유 부분과 torsion 부분으로 갈린다.

[^1]: Wikipedia, Structure theorem for finitely generated modules over a principal ideal domain, https://en.wikipedia.org/wiki/Structure_theorem_for_finitely_generated_modules_over_a_principal_ideal_domain

[^2]: Wikipedia, Semisimple module, https://en.wikipedia.org/wiki/Semisimple_module

# 연관 문서

## 선수지식

- [환](rings.md)
- [벡터 공간](vector-spaces.md)

## 더 알아보기

### 가군의 구성

- [완전열](exact-sequences.md)
- [텐서곱](tensor-products.md)

### 특수한 가군

- [PID 위의 유한생성 가군](finitely-generated-modules.md)
- [Nakayama 보조정리](nakayama-lemma.md)
- [사영가군](projective-modules.md)

### 표현론에서 쓰이는 곳

- [반단순환](semisimple-rings.md)
- [세포대수](cellular-algebras.md)

#ring_theory #algebra #linear_algebra #group_theory
