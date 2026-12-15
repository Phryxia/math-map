# 꼭짓점 분해 가능성

# 개요

**꼭짓점 분해 가능성(vertex decomposability)** 은 단체 복합체에서 꼭짓점 하나를 골라 그 꼭짓점을 지운 부분과 그 꼭짓점 둘레의 부분으로 나누는 일을, 두 부분이 모두 같은 성질을 가지도록 끝까지 되풀이할 수 있다는 성질이다. 사각형의 테두리를 변 넷으로 된 도형으로 보면, 한 변에서 출발해 꼭짓점을 공유하는 변으로 건너가며 맞은편 변에 이르는 데 두 걸음이 든다. 이런 걸음 수의 상한을 꼭짓점의 수에 대한 귀납으로 증명하려면 꼭짓점을 하나씩 지워도 도형이 무너지지 않아야 한다.

이 성질이 있으면 극대면 사이의 걸음 수가 꼭짓점 수에서 극대면의 크기를 뺀 값 이하이고, 복합체는 [껍질 벗기기 가능성](shellability.md)도 갖는다.

# 직관

사각형 테두리 $\Delta$ 는 꼭짓점 $1,2,3,4$ 와 변 $12,23,34,41$ 로 된 복합체다. 꼭짓점 $1$ 을 지우면 변 $23,34$ 로 된 경로가 남고, $1$ 의 둘레에는 $1$ 과 이웃한 점 $2,4$ 가 남는다.

경로 $23,34$ 에서 꼭짓점 $2$ 를 지우면 변 $34$ 하나가 남고, $2$ 의 둘레에는 점 $3$ 하나가 남는다. 둘 다 더 나눌 것이 없는 단체다. 점 $2,4$ 에서 $2$ 를 지우면 점 $4$ 가, $2$ 의 둘레에는 빈 면 하나가 남아 역시 단체다.

변 $12$ 에서 변 $34$ 로 가는 걸음을 꼭짓점 $1$ 을 지우는 순서를 따라 센다. $12$ 는 $1$ 을 포함하고 $34$ 는 포함하지 않으므로, $12$ 에서 $1$ 을 지운 쪽의 변 $23$ 으로 한 걸음 가고, 경로 $23,34$ 안에서 한 걸음 더 간다. 두 걸음은 꼭짓점 수 $4$ 에서 변의 크기 $2$ 를 뺀 값이다.

# 정의

## 지움과 링크

단체 복합체, 면, 극대면, 순수 복합체의 정의와 기호는 껍질 벗기기 가능성 문서의 것을 쓰고, 극대면의 크기를 $D$ 로 쓴다. 꼭짓점 $v$ 에 대해 다음 두 복합체를 $v$ 의 **지움(deletion)** 과 **링크(link)** 라 한다.

$$
\begin{gathered}
\mathrm{del}\thinspace v=\lbrace F\in\Delta:\thinspace v\notin F\rbrace\cr
\mathrm{lk}\thinspace v=\lbrace F\in\Delta:\thinspace v\notin F,\thinspace F\cup\lbrace v\rbrace\in\Delta\rbrace
\end{gathered}
$$

직관 절의 사각형 테두리에서 $\mathrm{del}\thinspace 1=\langle 23,34\rangle$, $\mathrm{lk}\thinspace 1=\langle 2,4\rangle$ 다.

## 꼭짓점 분해 가능성

순수 복합체 $\Delta$ 가 다음 가운데 하나이면 **꼭짓점 분해 가능(vertex decomposable)** 이라 한다[^1].

- $\Delta$ 가 단체, 곧 극대면이 하나뿐이다. 빈 면 하나로 된 $\lbrace\varnothing\rbrace$ 도 여기 든다.
- 꼭짓점 $v$ 가 있어 $\mathrm{lk}\thinspace v$ 와 $\mathrm{del}\thinspace v$ 가 모두 꼭짓점 분해 가능하고, $\mathrm{del}\thinspace v$ 의 극대면이 모두 크기 $D$ 다.

둘째 조건의 $v$ 를 **떨어내는 꼭짓점(shedding vertex)** 이라 한다. 직관 절의 계산은 $1$ 과 $2$ 가 차례로 떨어내는 꼭짓점이라는 것을 보인다.

변 $12$ 와 변 $34$ 로 된 복합체는 어느 꼭짓점을 지워도 크기 $1$ 인 극대면이 생기므로 꼭짓점 분해 가능하지 않다.

## 쌍대 그래프

순수 복합체의 극대면을 정점으로 두고, 크기 $D-1$ 인 면을 공유하는 두 극대면을 간선으로 이은 그래프를 **쌍대 그래프(dual graph)** 라 한다. 사각형 테두리의 쌍대 그래프는 변 넷이 이루는 길이 $4$ 의 순환이고 지름이 $2$ 다.

# 성질

## 껍질 벗기기 가능성

꼭짓점 분해 가능한 복합체는 shellable 이다[^1].

증명은 순서 하나를 만드는 데서 시작한다. $\mathrm{del}\thinspace v$ 의 shelling 을 먼저 놓고, 그 뒤에 $\mathrm{lk}\thinspace v$ 의 shelling 의 각 극대면 $G$ 마다 $G\cup\lbrace v\rbrace$ 를 차례로 잇는다. $G$ 는 $\mathrm{del}\thinspace v$ 의 면이므로, 뒤쪽 극대면 $G\cup\lbrace v\rbrace$ 가 앞의 것들과 만나는 부분은 $G$ 자신과 $G$ 의 경계에 $v$ 를 더한 면들로 생성된다. 이 면들이 모두 크기가 하나 작아서 shelling 조건이 성립한다.

## 지름의 상한

꼭짓점이 $n$ 개인 꼭짓점 분해 가능한 복합체의 쌍대 그래프는 지름이 $n-D$ 이하다[^1].

증명은 $n$ 에 대한 귀납을 쓴다. 떨어내는 꼭짓점 $v$ 와 두 극대면 $F,G$ 를 잡는다. 둘 다 $v$ 를 포함하지 않으면 $\mathrm{del}\thinspace v$ 안에서 $n-1-D$ 걸음 이하로 잇는다. 둘 다 $v$ 를 포함하면 $\mathrm{lk}\thinspace v$ 의 극대면 크기가 $D-1$ 이므로 $(n-1)-(D-1)$ 걸음 이하다. 하나만 포함하면 $\mathrm{del}\thinspace v$ 로 한 걸음 건넌 뒤 $n-1-D$ 걸음 이하로 가서, 합이 $n-D$ 이하다.

단체 다면체의 경계 복합체에서 이 상한은 쌍대인 단순 다면체에 대한 [Hirsch 추측](hirsch-conjecture.md)의 상한이다. Santos 의 반례가 있으므로 경계 복합체가 꼭짓점 분해 가능하지 않은 단체 다면체가 있다. 그런 다면체의 경계 복합체는 껍질 벗기기 가능성 문서의 Bruggesser–Mani 정리로 shellable 이므로, shellable 이지만 꼭짓점 분해 가능하지 않은 복합체가 있다.

# 활용

- [Matroid](matroids.md)의 독립 복합체. 독립집합 전체의 복합체는 순수이고 꼭짓점 분해 가능하다. Provan 과 Billera 는 이로부터 독립 복합체의 쌍대 그래프의 지름 상한을 얻었다[^1].
- 조합 가환대수. 꼭짓점 분해 가능하면 shellable 이고 Cohen–Macaulay 이므로, [Stanley–Reisner 환](stanley-reisner-rings.md)의 h 벡터가 음이 아니라는 결론을 귀납 하나로 얻는다.

[^1]: J. S. Provan, L. J. Billera, "Decompositions of simplicial complexes related to diameters of convex polyhedra", *Mathematics of Operations Research* 5 (1980), 576–594.

# 연관 문서

## 선수지식

- [껍질 벗기기 가능성](shellability.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #optimization #algebraic_topology
