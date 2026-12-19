# 텐서곱

# 개요

**텐서곱(tensor product)** 은 두 변수에 각각 선형인 사상을 한 변수의 [선형사상](linear-maps.md)으로 바꾸기 위해 두 [가군](modules.md) $M$, $N$ 에서 새 가군 $M\otimes_R N$ 을 만드는 구성이다. 다항식의 곱 $(f,g)\mapsto fg$ 는 한쪽을 고정하면 다른 쪽에 선형이지만, $f$ 와 $g$ 를 함께 두 배 하면 곱은 네 배가 되므로 쌍 $(f,g)$ 에 대한 선형사상이 아니다. 텐서곱은 새 원소 $f\otimes g$ 를 만들고 그 사이에 쌍선형성이 요구하는 관계만 넣어, 모든 쌍선형 사상이 $M\otimes_R N$ 위의 선형사상 하나로 적히게 한다.

# 직관

행렬식, 내적, 다항식의 곱은 모두 두 변수에 각각 선형인 사상이다. 이런 사상 $\beta:M\times N\to P$ 는 곱집합 $M\times N$ 위에서 정의되지만, $M\times N$ 은 가군으로서 직합 $M\oplus N$ 이고 $\beta$ 는 그 위의 선형사상이 아니다. $\beta(2m,2n)=4\beta(m,n)$ 이므로 스칼라가 두 번 곱해진다. 모든 쌍선형 사상이 한 번 거쳐 가는 가군을 새로 만들어 쌍선형성을 선형성으로 바꾸는 것이 텐서곱이다.

$M\otimes_R N$ 의 원소는 단순텐서 $m\otimes n$ 들의 유한 합이고 계산 규칙은 쌍선형성이 강제하는 것뿐이다. 표현이 유일하지 않아 $\mathbb Z\otimes_{\mathbb Z}\mathbb Z$ 에서 $2\otimes3$ 과 $6\otimes1$ 이 같은 원소다. $\mathbb Z/2\mathbb Z\otimes_{\mathbb Z}\mathbb Z/3\mathbb Z$ 을 계산하면, $\mathbb Z/2\mathbb Z$ 에서 $3x=x$ 이므로 $x\otimes y=3x\otimes y=x\otimes 3y$ 이고 $\mathbb Z/3\mathbb Z$ 에서 $3y=0$ 이라 값이 $0$ 이다. 두 가군이 모두 $0$ 이 아닌데 텐서곱이 $0$ 이며, 벡터 공간에서는 일어나지 않는다.

# 정의

## 보편성질

$R$ 을 가환환이라 하고 $M$ 과 $N$ 과 $P$ 를 $R$ 가군이라 하자. 사상 $\beta : M \times N \to P$ 가 각 변수에서 선형이면 **쌍선형(bilinear)** 이라 한다. 정수의 곱 $(m,n)\mapsto mn$ 은 쌍선형 사상 $\mathbb Z\times\mathbb Z\to\mathbb Z$ 다.

$R$ 가군 $M \otimes_R N$ 과 쌍선형 사상 $\otimes : M \times N \to M \otimes_R N$ 의 쌍이 다음 조건을 만족하면 **텐서곱(tensor product)** 이라 한다. 임의의 쌍선형 $\beta : M \times N \to P$ 에 대해, 다음 등식을 만족하는 $R$ 선형사상 $\tilde\beta : M \otimes_R N \to P$ 가 유일하게 존재한다.

$$
\beta = \tilde{\beta} \circ \otimes
$$

```mermaid
graph LR
  MN["M x N"] -- "쌍선형 beta" --> P["P"]
  MN -- "(m,n) |-> m (x) n" --> T["M (x)R N"]
  T -. "유일한 선형사상 beta~" .-> P
```

직관 절의 $\mathbb Z/2\mathbb Z\otimes_{\mathbb Z}\mathbb Z/3\mathbb Z$ 에서는 모든 쌍선형 사상 $\beta$ 가 $\beta(x,y)=\beta(3x,y)=\beta(x,3y)=0$ 이므로, 영가군과 영사상의 쌍이 보편성질을 만족해 텐서곱이 $0$ 이다.

## 존재 구성

집합 $M \times N$ 이 자유롭게 생성하는 자유 $R$ 가군 $F$ 를 잡는다. 즉 기호 $e_{(m,n)}$ 들이 기저다. 부분가군 $K$ 를 다음 원소들이 생성하도록 둔다.

$$
\begin{gathered}
e_{(m+m',\thinspace n)} - e_{(m,n)} - e_{(m',n)}\cr
e_{(m,\thinspace n+n')} - e_{(m,n)} - e_{(m,n')}\cr
e_{(rm,\thinspace n)} - r\thinspace e_{(m,n)}\cr
e_{(m,\thinspace rn)} - r\thinspace e_{(m,n)}
\end{gathered}
$$

그리고 텐서곱과 그 원소를 다음 식으로 정의한다.

$$
\begin{gathered}
M \otimes_R N := F / K\cr
m \otimes n := e_{(m,n)} + K
\end{gathered}
$$

$m\otimes n$ 꼴의 원소를 **단순텐서(simple tensor)** 라 한다. 구성상 $\otimes$ 는 쌍선형이고, $F$ 의 보편성질(기저 위의 값이 사상을 결정한다)에 $K$ 가 핵에 들어간다는 조건을 더하면 보편성질이 그대로 나온다.

## 사상의 텐서곱

$f : M \to M'$ 과 $g : N \to N'$ 이 선형이면 $f \otimes g : M \otimes N \to M' \otimes N'$ 이 $(f \otimes g)(m \otimes n) = f(m) \otimes g(n)$ 으로 정의된다. $f=g$ 가 $\mathbb Z$ 위의 $2$ 배 사상이면 $(f\otimes g)(1\otimes1)=2\otimes2=4(1\otimes1)$ 이다. 이로써 $- \otimes N$ 은 가군 [범주](category.md) 위의 함자가 된다.

# 성질

## 유일성

보편성질로 정의된 대상이 늘 그렇듯 텐서곱은 유일하다. 두 텐서곱이 있으면 서로를 통해 유일한 사상이 오가고 그 합성이 항등사상이 되므로 표준 동형이 하나 정해진다. 이 논법은 [수반](adjunctions.md)의 단위(unit) 이 갖는 보편성질과 같은 형태다.

## 기저를 쓴 계산

$V$ 와 $W$ 가 체 $k$ 위 [벡터 공간](vector-spaces.md)이고 기저가 각각 $\lbrace v_1, \dots, v_m\rbrace$ 과 $\lbrace w_1, \dots, w_n\rbrace$ 이면, 다음 원소들이 $V \otimes_k W$ 의 기저다.

$$
\lbrace v_i \otimes w_j : 1 \le i \le m,\thinspace 1 \le j \le n \rbrace
$$

따라서 다음 차원 공식이 성립한다.

$$
\dim (V \otimes_k W) = (\dim V)(\dim W)
$$

직합의 차원이 더해지는 것과 대비된다. 자유가군에 대해서도 같은 진술이 성립하여 $R^m \otimes_R R^n \cong R^{mn}$ 이다.

## 기본 동형

다음 동형은 모두 표준 동형이며 보편성질로 곧바로 확인된다.

$$
\begin{gathered}
M \otimes_R N \cong N \otimes_R M\cr
(M \otimes_R N) \otimes_R P \cong M \otimes_R (N \otimes_R P)\cr
R \otimes_R M \cong M\cr
\Big(\bigoplus M_i\Big) \otimes_R N \cong \bigoplus (M_i \otimes_R N)
\end{gathered}
$$

마지막 식의 직합은 첨자 $i$ 전체에 걸친다. 직합과 교환하는 성질은 텐서곱이 왼쪽 수반이라는 데서 나온다.

## 텐서–Hom 수반

다음 자연동형이 성립한다.

$$
\mathop{\mathrm{Hom}}\nolimits_R(M \otimes_R N, P) \thickspace\cong\thickspace \mathop{\mathrm{Hom}}\nolimits_R\big(M, \mathop{\mathrm{Hom}}\nolimits_R(N, P)\big)
$$

좌변의 사상은 $M \times N$ 위의 쌍선형 사상과 같고, 우변은 $m$ 을 넣으면 $N \to P$ 사상이 나오는 사상이다. 두 쪽이 같은 자료를 가리킨다. 범주론에서는 다음 수반으로 적는다.

$$
{-} \otimes_R N \thickspace\dashv\thickspace \mathop{\mathrm{Hom}}\nolimits_R(N, -)
$$

자세한 틀은 수반 문서에 있다. 집합의 curry 와 uncurry 를 대수로 옮긴 판이다.

## 우완전성

$N$ 을 고정하면 $- \otimes_R N$ 은 우완전이다. 즉 다음 정확열에 텐서곱을 적용해도 정확하다.

$$
\begin{gathered}
A \to B \to C \to 0\cr
A \otimes N \to B \otimes N \to C \otimes N \to 0
\end{gathered}
$$

첫째 줄이 정확하면 둘째 줄도 정확하다. 위 수반으로 $- \otimes N$ 은 왼쪽 수반이고, 왼쪽 수반은 쌍대극한을 보존한다. 전사와 몫은 쌍대극한으로 표현되므로 오른쪽 끝의 정확성이 따라온다. 직접 증명도 짧다. $C \otimes N$ 이 $B \otimes N$ 의 몫으로서 갖는 보편성질을 확인하면 된다.

## 좌완전성의 실패

단사성은 보존되지 않는다. 표준 반례는 곱하기 $2$ 로 주어지는 단사 $\mathbb Z \to \mathbb Z$ 에 $\mathbb Z/2\mathbb Z$ 를 텐서한 것이다. 다음 두 사상 가운데 첫째가 둘째로 바뀐다.

$$
\begin{gathered}
\mathbb{Z} \xrightarrow{\times 2} \mathbb{Z}\cr
\mathbb{Z}/2\mathbb{Z} \xrightarrow{0} \mathbb{Z}/2\mathbb{Z}
\end{gathered}
$$

첫째는 단사지만 둘째는 영사상이다. 이 실패의 정도를 재는 것이 Tor 함자이고, 예컨대 $\mathop{\mathrm{Tor}}\nolimits_1^{\mathbb Z}(\mathbb Z/2\mathbb Z, \mathbb Z/2\mathbb Z) = \mathbb Z/2\mathbb Z$ 다. $- \otimes N$ 이 항상 단사성을 보존하는 가군 $N$ 을 [평탄 가군](flat-modules.md)이라 한다. 자유가군은 평탄하고, 주 아이디얼 정역(principal ideal domain, PID) 위에서는 torsion-free 와 평탄이 같다.

## 스칼라 확장

환 준동형 $f : R \to S$ 가 있으면 $S$ 는 $R$ 가군이므로 다음 대응이 $R$ 가군을 $S$ 가군으로 보낸다.

$$
M \thickspace\longmapsto\thickspace S \otimes_R M
$$

이를 스칼라 확장이라 하고, 스칼라를 잊는 제한 함자의 왼쪽 수반이다. 곧 다음 동형이 성립한다.

$$
\mathop{\mathrm{Hom}}\nolimits_S(S \otimes_R M, N) \cong \mathop{\mathrm{Hom}}\nolimits_R(M, N)
$$

구체적인 예가 [실수](real-numbers.md) 벡터 공간의 복소화 $\mathbb C \otimes_{\mathbb R} V$ 다. 실수 $n$ 차원 공간은 복소 $n$ 차원 공간이 되고, 실행렬은 같은 성분의 복소행렬이 된다. 실수 위에서는 [고윳값](eigenvalues.md)이 없던 회전행렬이 복소화 후 대각화되는 일이 여기서 일어난다. 국소화 $S^{-1}R \otimes_R M$ 도 같은 형태이며 [국소화](localization-rings.md)에서 다룬다.

## 체 위의 단순화

체 위 벡터 공간은 모두 자유이므로 텐서곱이 완전 함자이고 차원 공식으로 계산이 끝난다. 소멸과 Tor 는 $R$ 이 체가 아닐 때 생기는 현상이며, 텐서곱의 난이도는 계수환의 난이도와 같다.

# 활용

## Kronecker 곱

기저를 고정하면 텐서곱은 [행렬](matrices.md) 연산이 된다. 이 행렬을 [Kronecker 곱](kronecker-product.md)이라 한다. $A$ 가 $m \times n$ 이고 $B$ 가 $p \times q$ 일 때 $A \otimes B$ 는 다음 $mp \times nq$ 블록 행렬이며, 선형사상의 텐서곱을 표현한다[^1].

$$
A \otimes B = \begin{pmatrix} a_{11}B & \cdots & a_{1n}B \cr \vdots & & \vdots \cr a_{m1}B & \cdots & a_{mn}B \end{pmatrix}
$$

유용한 항등식이 몇 개 있다. $A$ 가 $n \times n$, $B$ 가 $q \times q$ 정사각행렬이면 다음 등식이 성립한다.

$$
\begin{gathered}
(A \otimes B)(C \otimes D) = (AC) \otimes (BD)\cr
\mathrm{tr}(A \otimes B) = \mathrm{tr}(A)\mathrm{tr}(B)\cr
\det(A \otimes B) = (\det A)^{q} (\det B)^{n}
\end{gathered}
$$

첫째 식은 곱이 정의되는 크기의 $C$, $D$ 에서 성립한다. 정사각행렬의 고윳값은 곱으로 나타난다. $A$ 의 고윳값이 $\lambda_i$ 이고 $B$ 의 고윳값이 $\mu_j$ 이면 $A \otimes B$ 의 고윳값은 $\lambda_i \mu_j$ 전부다.

$V \otimes W$ 의 원소를 행렬로 펼쳤을 때 랭크가 $1$ 인 것이 단순텐서이고, 양자정보에서 [양자 얽힘](quantum-entanglement.md)의 여부를 판정하는 기준도 이것이다.

## 다중선형대수

텐서곱을 반복하면 $T^k(V) = V \otimes \dots \otimes V$ 를 얻고, 대칭·반대칭 몫을 취하면 대칭곱과 외대수가 나온다. $n$ 차원 공간 $V$ 에서 외대수의 $n$ 차 성분 $\Lambda^n V$ 가 1차원인 것이 [행렬식](determinants.md)의 존재와 유일성을 설명한다. 미분기하에서 계량과 [미분형식](differential-forms.md)이 모두 접공간의 텐서이며, [Riemann 계량](riemannian-metrics.md)은 대칭 2차 텐서장이다.

## 표현론

두 표현의 텐서곱은 다시 표현이고, 지표는 다음 곱으로 계산된다.

$$
\chi_{V \otimes W}(g) = \chi_V(g)\thinspace \chi_W(g)
$$

이 성질이 [군의 표현](group-representations.md)에서 기약표현의 곱을 분해하는 계산의 출발점이며, 물리의 각운동량 합성 규칙이 같은 계산이다.

## 대수와 기하

- 두 $R$ 대수 $A$ 와 $B$ 의 텐서곱 $A \otimes_R B$ 는 다시 대수이고, 기하적으로는 두 스킴의 올곱에 해당한다. [체의 확대](field-extensions.md)에서 $K \otimes_k L$ 을 계산하면 두 확대가 얼마나 독립적인지가 드러난다.
- 다항식환끼리의 관계 $k\lbrack x\rbrack \otimes_k k\lbrack y\rbrack \cong k\lbrack x, y\rbrack$ 에서 [다항식환](polynomial-rings.md)의 변수 추가는 텐서곱이다.
- 기계학습과 수치계산에서 고차원 배열의 분해(CP 분해(canonical polyadic decomposition), Tucker 분해)는 텐서곱 공간의 낮은 랭크 근사이며, 행렬의 [특이값 분해](singular-value-decomposition.md)를 다중선형으로 밀어 올린 것이다[^2].

[^1]: Wikipedia, Kronecker product, https://en.wikipedia.org/wiki/Kronecker_product

[^2]: Wikipedia, Tensor rank decomposition, https://en.wikipedia.org/wiki/Tensor_rank_decomposition

# 연관 문서

## 선수지식

- [가군](modules.md)
- [선형사상](linear-maps.md)

## 더 알아보기

- [외대수](exterior-algebra.md)
- [보편포락대수](universal-enveloping-algebra.md)
- [유도 함자](derived-functors.md)
- [평탄 가군](flat-modules.md)
- [모듈러 텐서범주](modular-tensor-categories.md)
- [양자 회로](quantum-circuits.md)

#ring_theory #linear_algebra #construction
